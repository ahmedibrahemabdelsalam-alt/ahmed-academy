// Academy features added in December 2026:
// keep-alive, notifications (WhatsApp / Telegram / email), self sign-up & password reset,
// manual payments with receipts, course sections, quizzes, certificates, reviews,
// link previews (Open Graph) and Google-friendly course pages.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');

let nodemailer = null;
try { nodemailer = require('nodemailer'); } catch { /* email optional */ }

module.exports = function setupFeatures(ctx) {
  const {
    app, admin, supabase, requireDb, rateLimit, clip, truthy, must,
    rawContent, bust, currentStudent, hashPassword, verifyPassword, genPassword,
    signToken, setSessionCookie, uploadTo, PRIVATE_BUCKET, topicPath, env,
  } = ctx;

  const receiptUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 8 * 1024 * 1024 },
    fileFilter: (req, file, cb) => cb(null, /^(image\/|application\/pdf)/.test(file.mimetype || '')),
  });
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nowIso = () => new Date().toISOString();
  const cairo = () => new Date().toLocaleString('ar-EG', { timeZone: 'Africa/Cairo' });
  const originOf = (req) => (env.SITE_URL || `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`).replace(/\/+$/, '');
  const CURRENCIES = ['EGP', 'SAR', 'USD', 'AED', 'KWD', 'QAR', 'EUR'];

  // ======================= settings & secrets =======================
  async function settingsData() {
    const { data } = await supabase.from('settings').select('data').eq('id', 1).maybeSingle();
    return (data && data.data) || {};
  }
  async function secrets() {
    const s = ((await rawContent()).profile || {}).secrets || {};
    return {
      callmebot_phone: s.callmebot_phone || env.CALLMEBOT_PHONE || '',
      callmebot_apikey: s.callmebot_apikey || env.CALLMEBOT_APIKEY || '',
      telegram_token: s.telegram_token || env.TELEGRAM_BOT_TOKEN || '',
      telegram_chat_id: s.telegram_chat_id || env.TELEGRAM_CHAT_ID || '',
      gmail_user: s.gmail_user || env.GMAIL_USER || '',
      gmail_app_password: s.gmail_app_password || env.GMAIL_APP_PASSWORD || '',
      notify_email: s.notify_email || env.NOTIFY_EMAIL || '',
      gemini_api_key: s.gemini_api_key || env.GEMINI_API_KEY || '',
    };
  }

  // ======================= notifications =======================
  async function sendWhatsApp(text, sec) {
    if (!sec.callmebot_phone || !sec.callmebot_apikey) return { ok: false, skipped: true };
    try {
      const url = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(sec.callmebot_phone) +
        '&text=' + encodeURIComponent(text) + '&apikey=' + encodeURIComponent(sec.callmebot_apikey);
      const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
      const body = await r.text();
      const ok = r.ok && !/error|invalid|not\s+allowed/i.test(body.slice(0, 300));
      return { ok, reason: ok ? '' : body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200) };
    } catch (e) { return { ok: false, reason: e.message }; }
  }
  async function sendTelegram(text, sec) {
    if (!sec.telegram_token || !sec.telegram_chat_id) return { ok: false, skipped: true };
    try {
      const r = await fetch(`https://api.telegram.org/bot${sec.telegram_token}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: sec.telegram_chat_id, text, disable_web_page_preview: true }),
        signal: AbortSignal.timeout(15000),
      });
      const d = await r.json().catch(() => ({}));
      return { ok: !!d.ok, reason: d.ok ? '' : d.description || `HTTP ${r.status}` };
    } catch (e) { return { ok: false, reason: e.message }; }
  }
  let mailer = null, mailerKey = '';
  function getMailer(sec) {
    if (!nodemailer || !sec.gmail_user || !sec.gmail_app_password) return null;
    const key = sec.gmail_user + '|' + sec.gmail_app_password;
    if (!mailer || mailerKey !== key) {
      mailer = nodemailer.createTransport({ service: 'gmail', auth: { user: sec.gmail_user, pass: sec.gmail_app_password.replace(/\s+/g, '') } });
      mailerKey = key;
    }
    return mailer;
  }
  async function sendEmail(to, subject, text, html, sec) {
    sec = sec || (await secrets());
    const m = getMailer(sec);
    if (!m || !to) return { ok: false, skipped: true };
    try {
      const site = ((await rawContent()).profile || {}).site_ar || 'الأكاديمية';
      await m.sendMail({ from: `"${site}" <${sec.gmail_user}>`, to, subject, text, html });
      return { ok: true };
    } catch (e) { return { ok: false, reason: e.message }; }
  }
  // Tell the owner about something on every channel that is set up.
  async function notify(text) {
    try {
      const sec = await secrets();
      const [wa, tg, em] = await Promise.all([
        sendWhatsApp(text, sec),
        sendTelegram(text, sec),
        sec.notify_email ? sendEmail(sec.notify_email, text.split('\n')[0].slice(0, 120), text, null, sec) : { ok: false, skipped: true },
      ]);
      const res = { whatsapp: wa, telegram: tg, email: em };
      Object.entries(res).forEach(([k, v]) => { if (!v.ok && !v.skipped) console.warn(`notify via ${k} failed:`, v.reason); });
      return res;
    } catch (e) {
      console.warn('notify failed:', e.message);
      return {};
    }
  }

  // ======================= keep-alive =======================
  // /api/health touches the database, so an outside pinger (UptimeRobot / GitHub Actions)
  // keeps both Render and Supabase awake.
  async function dbPing() {
    try {
      const { error } = await supabase.from('settings').select('id').limit(1);
      return !error;
    } catch { return false; }
  }
  app.get('/api/health', async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const db = supabase ? await dbPing() : false;
    let ch = {};
    if (db) {
      const s = await secrets().catch(() => ({}));
      ch = {
        whatsapp: !!(s.callmebot_phone && s.callmebot_apikey),
        telegram: !!(s.telegram_token && s.telegram_chat_id),
        email: !!(nodemailer && s.gmail_user && s.gmail_app_password),
        chatbot: !!s.gemini_api_key,
      };
    }
    res.status(db ? 200 : 503).json({ ok: db, supabase: !!supabase, db, ...ch, time: nowIso() });
  });
  if (supabase) setInterval(dbPing, 6 * 3600e3).unref();

  // ======================= sign-up & password reset =======================
  const meta = async () => (await rawContent()).profile || {};
  function cleanUsername(u) { return clip(u, 40).toLowerCase().replace(/\s+/g, '.').replace(/[^a-z0-9._-]/g, ''); }
  const validEmail = (e) => !e || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

  async function loginResponse(req, res, st) {
    const token = signToken(st);
    setSessionCookie(req, res, token);
    req._student = undefined;
    req.headers.cookie = 'sid=' + encodeURIComponent(token);
    const full = await currentStudent(req);
    return full;
  }

  app.post('/api/auth/register', requireDb, rateLimit(5, 60 * 60 * 1000, 'register'), async (req, res) => {
    try {
      if (req.body.website) return res.json({ ok: true });
      if ((await meta()).allow_signup === false) return res.status(403).json({ error: 'signup_closed' });
      const name = clip(req.body.name, 120);
      const phone = clip(req.body.phone, 30);
      const email = clip(req.body.email, 120).toLowerCase();
      const password = String(req.body.password || '');
      let username = cleanUsername(req.body.username);
      if (name.length < 3) return res.status(400).json({ error: 'name' });
      if (!/^[+\d\s\-()]{7,30}$/.test(phone)) return res.status(400).json({ error: 'phone' });
      if (!validEmail(email)) return res.status(400).json({ error: 'email' });
      if (password.length < 6) return res.status(400).json({ error: 'password' });
      if (email) {
        const { data: dup } = await supabase.from('students').select('id').ilike('email', email).maybeSingle();
        if (dup) return res.status(409).json({ error: 'email_taken' });
      }
      if (!username) username = cleanUsername((email.split('@')[0] || '') || 'student' + phone.replace(/\D/g, '').slice(-4));
      if (username.length < 3) username = 'student' + crypto.randomInt(1000, 9999);
      const base = username;
      for (let i = 0; i < 6; i++) {
        const { data: taken } = await supabase.from('students').select('id').eq('username', username).maybeSingle();
        if (!taken) break;
        if (req.body.username && i === 0) return res.status(409).json({ error: 'username_taken' });
        username = `${base}${crypto.randomInt(10, 999)}`;
      }
      const { data: st, error } = await supabase.from('students').insert({
        username, name, phone, email: email || null, password_hash: hashPassword(password), self_registered: true, active: true,
      }).select('*').single();
      if (error) return res.status(400).json({ error: /duplicate/i.test(error.message) ? 'username_taken' : error.message });
      notify(`🆕 طالب جديد سجّل في الموقع\n👤 ${name}\n📞 ${phone}${email ? `\n✉️ ${email}` : ''}\n🔑 اليوزر: ${username}\n🕒 ${cairo()}`);
      await loginResponse(req, res, st);
      res.json({ ok: true, username });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post('/api/auth/forgot', requireDb, rateLimit(5, 60 * 60 * 1000, 'forgot'), async (req, res) => {
    try {
      const login = clip(req.body.login, 120).toLowerCase();
      if (!login) return res.status(400).json({ error: 'empty' });
      let st = null;
      if (login.includes('@')) ({ data: st } = await supabase.from('students').select('*').ilike('email', login).maybeSingle());
      if (!st) ({ data: st } = await supabase.from('students').select('*').eq('username', login).maybeSingle());
      if (!st && /\d{7,}/.test(login.replace(/\D/g, ''))) {
        const digits = login.replace(/\D/g, '').slice(-9);
        const { data: list } = await supabase.from('students').select('*').ilike('phone', `%${digits}`).limit(2);
        if (list && list.length === 1) st = list[0];
      }
      const sec = await secrets();
      if (st && st.active && st.email && getMailer(sec)) {
        const token = crypto.randomBytes(24).toString('base64url');
        await supabase.from('students').update({
          reset_hash: crypto.createHash('sha256').update(token).digest('hex'),
          reset_expires: new Date(Date.now() + 3600e3).toISOString(),
        }).eq('id', st.id);
        const link = `${originOf(req)}/#reset/${token}`;
        const r = await sendEmail(st.email, 'إعادة تعيين الباسورد',
          `أهلاً ${st.name}\n\nاضغط على اللينك ده عشان تعمل باسورد جديد (صالح لمدة ساعة):\n${link}\n\nاسم المستخدم بتاعك: ${st.username}\n\nلو ماطلبتش ده، تجاهل الرسالة.`,
          `<div dir="rtl" style="font-family:Tahoma,Arial;font-size:15px;line-height:1.8">أهلاً ${esc(st.name)}<br><br>اضغط على الزرار ده عشان تعمل باسورد جديد (صالح لمدة ساعة):<br><br>
           <a href="${esc(link)}" style="background:#107c41;color:#fff;padding:10px 22px;border-radius:10px;text-decoration:none;font-weight:bold">إعادة تعيين الباسورد</a><br><br>
           اسم المستخدم بتاعك: <b dir="ltr">${esc(st.username)}</b><br><small style="color:#777">لو ماطلبتش ده، تجاهل الرسالة.</small></div>`, sec);
        if (r.ok) return res.json({ ok: true, via: 'email' });
      }
      // no email on file (or email not set up): the owner resets it by hand
      await supabase.from('requests').insert({
        name: st ? st.name : 'طلب نسيت الباسورد',
        phone: st ? st.phone || '' : login.replace(/[^\d+]/g, '').slice(0, 30) || '-',
        item_title: '🔑 نسيت الباسورد',
        message: `نسيت الباسورد — كتب: ${login}${st ? ` (اليوزر: ${st.username})` : ' (مش لاقيين حساب بالبيانات دي)'}`,
      });
      notify(`🔑 طلب "نسيت الباسورد"\nكتب: ${login}\n${st ? `👤 ${st.name} — اليوزر: ${st.username}${st.phone ? `\n📞 ${st.phone}\n↩️ https://wa.me/${st.phone.replace(/\D/g, '')}` : ''}\nمن لوحة التحكم ← الطلاب ← 🔑 باسورد جديد` : '⚠️ مش لاقيين حساب بالبيانات دي'}\n🕒 ${cairo()}`);
      res.json({ ok: true, via: 'admin' });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post('/api/auth/reset', requireDb, rateLimit(10, 60 * 60 * 1000, 'reset'), async (req, res) => {
    try {
      const token = clip(req.body.token, 100);
      const password = String(req.body.password || '');
      if (password.length < 6) return res.status(400).json({ error: 'password' });
      const hash = crypto.createHash('sha256').update(token).digest('hex');
      const { data: st } = await supabase.from('students').select('*').eq('reset_hash', hash).maybeSingle();
      if (!st || !st.reset_expires || new Date(st.reset_expires) < new Date()) return res.status(400).json({ error: 'expired' });
      const tv = (st.token_version || 0) + 1;
      await supabase.from('students').update({ password_hash: hashPassword(password), token_version: tv, reset_hash: null, reset_expires: null }).eq('id', st.id);
      await loginResponse(req, res, { ...st, token_version: tv });
      res.json({ ok: true, username: st.username });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  // ======================= course helpers =======================
  async function courseById(id) {
    const { data } = await supabase.from('categories').select('*').eq('id', id).maybeSingle();
    return data;
  }
  const hasCourse = (st, c) => !!(c && (c.is_free || (st && st.courses.has(c.id))));
  function cleanPrices(list) {
    return (Array.isArray(list) ? list : [])
      .map((p) => ({ currency: String(p.currency || '').toUpperCase().slice(0, 3), amount: Math.round(Number(p.amount) * 100) / 100 }))
      .filter((p) => CURRENCIES.includes(p.currency) && p.amount > 0)
      .filter((p, i, a) => a.findIndex((x) => x.currency === p.currency) === i);
  }

  // ======================= manual payments =======================
  app.post('/api/orders', requireDb, rateLimit(6, 60 * 60 * 1000, 'orders'), receiptUpload.single('receipt'), async (req, res) => {
    try {
      const st = await currentStudent(req);
      if (!st) return res.status(401).json({ error: 'not_logged_in' });
      const c = await courseById(Number(req.body.category_id));
      if (!c || !c.published) return res.status(404).json({ error: 'course' });
      if (c.is_free) return res.status(400).json({ error: 'free_course' });
      const price = cleanPrices(c.prices).find((p) => p.currency === String(req.body.currency || '').toUpperCase());
      if (!price) return res.status(400).json({ error: 'currency' });
      const methods = ((await meta()).payment_methods || []);
      const method = methods.find((m) => m.id === req.body.method);
      if (!method) return res.status(400).json({ error: 'method' });
      if (!req.file) return res.status(400).json({ error: 'receipt' });
      const { data: pending } = await supabase.from('orders').select('id').eq('student_id', st.id).eq('category_id', c.id).eq('status', 'pending').limit(1);
      if (pending && pending.length) return res.status(409).json({ error: 'pending_exists' });
      const up = await uploadTo(PRIVATE_BUCKET, req.file, 'receipts');
      const row = {
        student_id: st.id, category_id: c.id, course_name: c.name_ar, currency: price.currency, amount: price.amount,
        method: method.name_ar || method.id, reference: clip(req.body.reference, 120), note: clip(req.body.note, 500), receipt_path: up.path,
      };
      const order = must(await supabase.from('orders').insert(row).select().single());
      const { data: who } = await supabase.from('students').select('phone').eq('id', st.id).maybeSingle();
      notify(`💳 دفع جديد محتاج مراجعة\n👤 ${st.name} (${st.username})${who && who.phone ? `\n📞 ${who.phone}` : ''}\n📚 ${c.name_ar}\n💰 ${price.amount} ${price.currency} — ${row.method}${row.reference ? `\n#️⃣ رقم العملية: ${row.reference}` : ''}\n✅ وافق من لوحة التحكم ← 💳 المدفوعات\n🕒 ${cairo()}`);
      res.json({ ok: true, order: { id: order.id, status: order.status } });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  // ======================= quizzes & certificates =======================
  app.post('/api/quizzes/:id/submit', requireDb, rateLimit(30, 60 * 60 * 1000, 'quiz'), async (req, res) => {
    try {
      const st = await currentStudent(req);
      if (!st) return res.status(401).json({ error: 'not_logged_in' });
      const { data: q } = await supabase.from('quizzes').select('*').eq('id', Number(req.params.id)).eq('published', true).maybeSingle();
      if (!q) return res.status(404).json({ error: 'quiz' });
      if (!hasCourse(st, await courseById(q.category_id))) return res.status(403).json({ error: 'locked' });
      const qs = Array.isArray(q.questions) ? q.questions : [];
      const answers = Array.isArray(req.body.answers) ? req.body.answers.map((a) => (a === null || a === undefined ? null : Number(a))) : [];
      let right = 0;
      const results = qs.map((x, i) => {
        const ok = answers[i] === Number(x.correct);
        if (ok) right++;
        return { correct: Number(x.correct), ok, explain: x.explain || '' };
      });
      const score = qs.length ? Math.round((right / qs.length) * 100) : 0;
      const passed = score >= (q.pass_pct || 60);
      await supabase.from('quiz_attempts').insert({ student_id: st.id, quiz_id: q.id, score_pct: score, passed, answers });
      res.json({ score, passed, right, total: qs.length, pass_pct: q.pass_pct, results });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  async function certificateStatus(st, c) {
    const [{ data: lessons }, { data: quizzes }, { data: prog }, { data: atts }] = await Promise.all([
      supabase.from('items').select('id').eq('category_id', c.id).eq('section', 'video').eq('published', true),
      supabase.from('quizzes').select('id').eq('category_id', c.id).eq('published', true),
      supabase.from('progress').select('item_id').eq('student_id', st.id),
      supabase.from('quiz_attempts').select('quiz_id').eq('student_id', st.id).eq('passed', true),
    ]);
    const done = new Set((prog || []).map((p) => p.item_id));
    const passed = new Set((atts || []).map((a) => a.quiz_id));
    const L = lessons || [], Q = quizzes || [];
    return {
      lessons_total: L.length, lessons_done: L.filter((l) => done.has(l.id)).length,
      quizzes_total: Q.length, quizzes_passed: Q.filter((q) => passed.has(q.id)).length,
      ready: L.length + Q.length > 0 && L.every((l) => done.has(l.id)) && Q.every((q) => passed.has(q.id)),
    };
  }

  app.post('/api/certificates', requireDb, rateLimit(20, 60 * 60 * 1000, 'cert'), async (req, res) => {
    try {
      const st = await currentStudent(req);
      if (!st) return res.status(401).json({ error: 'not_logged_in' });
      const c = await courseById(Number(req.body.category_id));
      if (!c || !c.published || c.cert_enabled === false) return res.status(404).json({ error: 'course' });
      if (!hasCourse(st, c)) return res.status(403).json({ error: 'locked' });
      const { data: existing } = await supabase.from('certificates').select('code').eq('student_id', st.id).eq('category_id', c.id).maybeSingle();
      if (existing) return res.json({ code: existing.code });
      const status = await certificateStatus(st, c);
      if (!status.ready) return res.status(400).json({ error: 'not_ready', status });
      const code = 'AI-' + new Date().getFullYear() + '-' + crypto.randomBytes(4).toString('hex').toUpperCase();
      must(await supabase.from('certificates').insert({ code, student_id: st.id, category_id: c.id, student_name: st.name, course_name: c.name_ar }));
      notify(`🎓 شهادة جديدة\n👤 ${st.name}\n📚 ${c.name_ar}\n🔗 ${originOf(req)}/certificate/${code}`);
      res.json({ code });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  app.get('/api/certificates/status/:categoryId', requireDb, async (req, res) => {
    const st = await currentStudent(req);
    if (!st) return res.status(401).json({ error: 'not_logged_in' });
    const c = await courseById(Number(req.params.categoryId));
    if (!c) return res.status(404).json({ error: 'course' });
    res.json(await certificateStatus(st, c));
  });

  app.get('/certificate/:code', requireDb, async (req, res) => {
    const { data: cert } = await supabase.from('certificates').select('*').eq('code', clip(req.params.code, 40).toUpperCase()).maybeSingle();
    const p = await meta();
    const site = p.site_ar || 'أكاديمية أحمد إبراهيم';
    const owner = p.name_ar || 'أحمد إبراهيم';
    const url = `${originOf(req)}/certificate/${cert ? cert.code : ''}`;
    if (!cert) {
      return res.status(404).send(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>شهادة غير موجودة</title></head>
        <body style="font-family:Tahoma,Arial;text-align:center;padding:60px 16px"><h2>❌ الشهادة دي مش موجودة</h2><p>اتأكد من الكود وجرّب تاني.</p><a href="/">الرجوع للموقع</a></body></html>`);
    }
    const date = new Date(cert.issued_at).toLocaleDateString('ar-EG-u-nu-latn', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Africa/Cairo' });
    res.set('Cache-Control', 'no-store');
    res.send(`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>شهادة إتمام — ${esc(cert.student_name)}</title>
<meta property="og:title" content="${esc(`شهادة إتمام ${cert.course_name} — ${cert.student_name}`)}">
<meta property="og:description" content="${esc(`صادرة من ${site} • كود التحقق ${cert.code}`)}">
<meta property="og:image" content="${esc(originOf(req) + '/og-default.jpg')}">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&family=Amiri:wght@700&display=swap" rel="stylesheet">
<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #e9eee9; font-family: 'Cairo', Tahoma, sans-serif; color: #15201a; }
  .bar { max-width: 1123px; margin: 16px auto; display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 0 16px; flex-wrap: wrap; }
  .bar .ok { background: #e0f2e7; color: #0b5d30; padding: 6px 14px; border-radius: 999px; font-weight: 700; }
  .bar button, .bar a { background: #107c41; color: #fff; border: 0; padding: 9px 18px; border-radius: 10px; font: inherit; font-weight: 700; cursor: pointer; text-decoration: none; }
  .bar a { background: #fff; color: #107c41; border: 1px solid #107c41; }
  .sheet-wrap { overflow-x: auto; padding: 0 16px 24px; }
  .sheet { width: 1123px; height: 794px; margin: 0 auto; background: #fff; position: relative; padding: 46px; box-shadow: 0 10px 40px rgba(0,0,0,.12); }
  .frame { position: absolute; inset: 22px; border: 3px solid #107c41; border-radius: 6px; }
  .frame::after { content: ''; position: absolute; inset: 8px; border: 1px solid #f2c811; border-radius: 4px; }
  .inner { position: relative; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 6px; }
  .logo { width: 74px; height: 74px; border-radius: 18px; background: #107c41; color: #fff; display: grid; place-items: center; font: 900 30px Inter, Arial; margin-bottom: 6px; }
  .site { font-weight: 700; color: #107c41; letter-spacing: .5px; }
  h1 { font-family: 'Amiri', serif; font-size: 58px; margin: 4px 0 0; color: #0b5d30; }
  .lead { font-size: 20px; color: #5b6a60; margin: 8px 0 0; }
  .name { font-size: 46px; font-weight: 900; margin: 6px 0; padding: 0 40px 6px; border-bottom: 3px solid #f2c811; }
  .course { font-size: 28px; font-weight: 800; color: #107c41; margin: 4px 0 10px; }
  .foot { position: absolute; bottom: 10px; inset-inline: 30px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 15px; }
  .sign b { display: block; font-family: 'Amiri', serif; font-size: 26px; border-top: 2px solid #15201a; padding-top: 4px; min-width: 220px; }
  .meta { text-align: start; color: #5b6a60; line-height: 1.7; }
  .meta code { color: #15201a; font-weight: 700; direction: ltr; unicode-bidi: embed; }
  @media print { body { background: #fff; } .bar { display: none; } .sheet-wrap { padding: 0; overflow: visible; } .sheet { box-shadow: none; margin: 0; } }
</style></head>
<body>
  <div class="bar">
    <span class="ok">✅ شهادة صحيحة — صادرة من ${esc(site)}</span>
    <span><button onclick="window.print()">🖨️ طباعة / حفظ PDF</button> <a href="/">الرجوع للموقع</a></span>
  </div>
  <div class="sheet-wrap"><div class="sheet"><div class="frame"></div>
    <div class="inner">
      <div class="logo">AI</div>
      <div class="site">${esc(site)}</div>
      <h1>شهادة إتمام</h1>
      <p class="lead">تشهد ${esc(site)} بأن</p>
      <div class="name">${esc(cert.student_name)}</div>
      <p class="lead">أتمّ بنجاح جميع دروس واختبارات</p>
      <div class="course">${esc(cert.course_name)}</div>
      <div class="foot">
        <div class="meta">تاريخ الإصدار: <b>${esc(date)}</b><br>كود التحقق: <code>${esc(cert.code)}</code><br><span dir="ltr" style="font-size:13px">${esc(url)}</span></div>
        <div class="sign"><b>${esc(owner)}</b>المدرّب</div>
      </div>
    </div>
  </div></div>
</body></html>`);
  });

  // ======================= reviews =======================
  app.post('/api/reviews', requireDb, rateLimit(10, 60 * 60 * 1000, 'review'), async (req, res) => {
    try {
      const st = await currentStudent(req);
      if (!st) return res.status(401).json({ error: 'not_logged_in' });
      const c = await courseById(Number(req.body.category_id));
      if (!c) return res.status(404).json({ error: 'course' });
      if (!hasCourse(st, c)) return res.status(403).json({ error: 'locked' });
      const rating = Math.max(1, Math.min(5, Math.round(Number(req.body.rating) || 0)));
      const body = clip(req.body.body, 1500);
      if (!rating) return res.status(400).json({ error: 'rating' });
      const row = { category_id: c.id, student_id: st.id, name: clip(req.body.name, 80) || st.name, rating, body, approved: false, featured: false };
      const { data: old } = await supabase.from('reviews').select('id').eq('student_id', st.id).eq('category_id', c.id).maybeSingle();
      if (old) must(await supabase.from('reviews').update({ ...row, created_at: nowIso() }).eq('id', old.id));
      else must(await supabase.from('reviews').insert(row));
      bust();
      notify(`⭐ رأي جديد محتاج موافقة\n👤 ${row.name}\n📚 ${c.name_ar}\n${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}\n💬 ${body.slice(0, 300)}`);
      res.json({ ok: true });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  // ======================= student extras for /api/me =======================
  async function meExtras(st) {
    const [{ data: orders }, { data: certs }, { data: atts }, { data: revs }] = await Promise.all([
      supabase.from('orders').select('id,category_id,course_name,currency,amount,method,status,admin_note,created_at,decided_at').eq('student_id', st.id).order('created_at', { ascending: false }).limit(50),
      supabase.from('certificates').select('code,category_id,course_name,issued_at').eq('student_id', st.id),
      supabase.from('quiz_attempts').select('quiz_id,score_pct,passed').eq('student_id', st.id),
      supabase.from('reviews').select('category_id,rating,body,approved').eq('student_id', st.id),
    ]);
    const best = {};
    (atts || []).forEach((a) => { if (!best[a.quiz_id] || a.score_pct > best[a.quiz_id].score) best[a.quiz_id] = { score: a.score_pct, passed: a.passed || (best[a.quiz_id] || {}).passed }; });
    const { data: who } = await supabase.from('students').select('email,phone').eq('id', st.id).maybeSingle();
    return { orders: orders || [], certificates: certs || [], quizzes: best, reviews: revs || [], email: who && who.email, phone: who && who.phone };
  }

  // ======================= link previews & Google pages =======================
  const INDEX_FILE = path.join(__dirname, 'public', 'index.html');
  let indexTpl = null;
  const tpl = () => (indexTpl = indexTpl || fs.readFileSync(INDEX_FILE, 'utf8'));
  function priceText(c) {
    const p = cleanPrices(c.prices);
    if (c.is_free) return 'مجاني';
    if (p.length) return p.map((x) => `${x.amount} ${x.currency}`).join(' / ');
    return c.price || '';
  }
  async function renderPage(req, res, kind, key) {
    try {
      const origin = originOf(req);
      const data = await rawContent();
      const p = data.profile || {};
      const site = p.site_ar || 'أكاديمية أحمد إبراهيم';
      let title = `${site} | Excel · Power BI · Dynamics · المحاسبة`;
      let desc = p.bio_ar || 'كورسات Excel و Power BI و Dynamics والمحاسبة، محاضرات لايف وتمبلتات جاهزة.';
      let image = `${origin}/og-default.jpg`;
      let url = `${origin}/`;
      let ld = { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: site, url, logo: `${origin}/icons/icon-512.png`, founder: { '@type': 'Person', name: p.name_ar || 'أحمد إبراهيم' } };
      let body = '';
      let redirectHash = '';
      if (kind === 'course') {
        const c = data.categories.find((x) => x.slug === key && x.visibility !== 'members');
        if (c) {
          const lessons = data.items.filter((i) => i.category_id === c.id && i.section === 'video');
          title = `${c.name_ar} | ${site}`;
          desc = (c.desc_ar || c.desc_en || desc).replace(/\s+/g, ' ').slice(0, 200);
          if (c.cover_url) image = c.cover_url;
          url = `${origin}/course/${c.slug}`;
          redirectHash = `course/${c.slug}`;
          const revs = (data.reviews || []).filter((r) => r.category_id === c.id);
          const pr = cleanPrices(c.prices);
          ld = {
            '@context': 'https://schema.org', '@type': 'Course', name: c.name_ar, description: desc, url, inLanguage: 'ar',
            provider: { '@type': 'Organization', name: site, sameAs: origin },
            ...(c.is_free ? { isAccessibleForFree: true } : {}),
            ...(pr.length ? { offers: pr.map((x) => ({ '@type': 'Offer', price: x.amount, priceCurrency: x.currency, category: 'Paid' })) } : {}),
            ...(revs.length ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: (revs.reduce((s, r) => s + r.rating, 0) / revs.length).toFixed(1), reviewCount: revs.length } } : {}),
            hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online' },
          };
          body = `<h1>${esc(c.name_ar)}</h1><p>${esc(c.desc_ar || '')}</p><p>${esc(priceText(c))}</p>` +
            (c.outcomes_ar ? `<ul>${c.outcomes_ar.split('\n').filter(Boolean).map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : '') +
            (lessons.length ? `<ol>${lessons.map((l) => `<li>${esc(l.title_ar || l.title_en || '')}</li>`).join('')}</ol>` : '');
        }
      } else if (kind === 'topic') {
        const t = data.topics.find((x) => String(x.id) === String(key));
        if (t) {
          title = `${t.name_ar} | ${site}`;
          desc = t.desc_ar || `كورسات ${t.name_ar} — ${site}`;
          url = `${origin}/topic/${t.id}`;
          redirectHash = `topic/${t.id}`;
          ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.name_ar, url };
        }
      }
      const head = `<title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:type" content="${kind === 'course' ? 'article' : 'website'}" />
  <meta property="og:site_name" content="${esc(site)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:image" content="${esc(image)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="ar_EG" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${esc(image)}" />
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
  ${redirectHash ? `<script>if(!location.hash)history.replaceState(null,'','/#${redirectHash}');</script>` : ''}`;
      let html = tpl()
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace(/<meta name="description"[^>]*>/, '')
        .replace('</head>', `  ${head}\n</head>`);
      if (body) html = html.replace('<body>', `<body>\n  <noscript><div style="padding:16px">${body}</div></noscript>`);
      res.set('Cache-Control', 'no-cache');
      res.type('html').send(html);
    } catch (e) {
      res.sendFile(INDEX_FILE);
    }
  }
  app.get('/', (req, res) => renderPage(req, res, 'home'));
  app.get('/course/:slug', (req, res) => renderPage(req, res, 'course', clip(req.params.slug, 80)));
  app.get('/topic/:id', (req, res) => renderPage(req, res, 'topic', Number(req.params.id)));

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${originOf(req)}/sitemap.xml\n`);
  });
  app.get('/sitemap.xml', async (req, res) => {
    try {
      const origin = originOf(req);
      const data = await rawContent();
      const urls = [`${origin}/`]
        .concat(data.categories.filter((c) => c.visibility !== 'members').map((c) => `${origin}/course/${encodeURIComponent(c.slug)}`))
        .concat(data.topics.map((t) => `${origin}/topic/${t.id}`));
      res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>`);
    } catch (e) {
      res.status(500).send('error');
    }
  });

  // ======================= admin endpoints =======================
  // modules (sections inside a course)
  function moduleFields(b) {
    return { category_id: Number(b.category_id) || null, title_ar: clip(b.title_ar, 160), title_en: clip(b.title_en, 160), sort_order: Number(b.sort_order) || 0 };
  }
  admin.post('/modules', async (req, res) => {
    try {
      const row = moduleFields(req.body);
      if (!row.category_id || !row.title_ar) return res.status(400).json({ error: 'اختار الكورس واكتب اسم القسم' });
      const data = must(await supabase.from('modules').insert(row).select().single());
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.put('/modules/:id', async (req, res) => {
    try {
      const row = moduleFields(req.body);
      if (!row.title_ar) return res.status(400).json({ error: 'اكتب اسم القسم' });
      delete row.category_id;
      const data = must(await supabase.from('modules').update(row).eq('id', Number(req.params.id)).select().single());
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.delete('/modules/:id', async (req, res) => {
    try { must(await supabase.from('modules').delete().eq('id', Number(req.params.id))); bust(); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });

  // quizzes
  function quizFields(b) {
    const questions = (Array.isArray(b.questions) ? b.questions : []).slice(0, 100).map((q) => {
      const options = (Array.isArray(q.options) ? q.options : []).map((o) => clip(o, 300)).filter(Boolean).slice(0, 8);
      return { q: clip(q.q, 1000), options, correct: Math.max(0, Math.min(options.length - 1, Number(q.correct) || 0)), explain: clip(q.explain, 1000) };
    }).filter((q) => q.q && q.options.length >= 2);
    return {
      category_id: Number(b.category_id) || null, module_id: Number(b.module_id) || null,
      title_ar: clip(b.title_ar, 200), title_en: clip(b.title_en, 200),
      pass_pct: Math.max(1, Math.min(100, Number(b.pass_pct) || 60)), questions,
      sort_order: Number(b.sort_order) || 0, published: b.published !== false && b.published !== 'false',
    };
  }
  admin.post('/quizzes', async (req, res) => {
    try {
      const row = quizFields(req.body);
      if (!row.category_id || !row.title_ar) return res.status(400).json({ error: 'اختار الكورس واكتب عنوان الاختبار' });
      if (!row.questions.length) return res.status(400).json({ error: 'ضيف سؤال واحد على الأقل وفيه اختيارين' });
      const data = must(await supabase.from('quizzes').insert(row).select().single());
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.put('/quizzes/:id', async (req, res) => {
    try {
      const row = quizFields(req.body);
      if (!row.title_ar) return res.status(400).json({ error: 'اكتب عنوان الاختبار' });
      if (!row.questions.length) return res.status(400).json({ error: 'ضيف سؤال واحد على الأقل وفيه اختيارين' });
      const data = must(await supabase.from('quizzes').update(row).eq('id', Number(req.params.id)).select().single());
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.delete('/quizzes/:id', async (req, res) => {
    try { must(await supabase.from('quizzes').delete().eq('id', Number(req.params.id))); bust(); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });

  // reviews
  admin.post('/reviews', async (req, res) => {
    try {
      const b = req.body;
      const row = {
        category_id: Number(b.category_id) || null, name: clip(b.name, 80), body: clip(b.body, 1500),
        rating: Math.max(1, Math.min(5, Math.round(Number(b.rating) || 5))), approved: b.approved !== false, featured: !!b.featured,
      };
      if (!row.name) return res.status(400).json({ error: 'اكتب اسم صاحب الرأي' });
      const data = must(await supabase.from('reviews').insert(row).select().single());
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.patch('/reviews/:id', async (req, res) => {
    try {
      const b = req.body, row = {};
      ['approved', 'featured'].forEach((k) => { if (k in b) row[k] = !!b[k]; });
      if ('body' in b) row.body = clip(b.body, 1500);
      if ('name' in b) row.name = clip(b.name, 80);
      if ('rating' in b) row.rating = Math.max(1, Math.min(5, Math.round(Number(b.rating) || 5)));
      if ('category_id' in b) row.category_id = Number(b.category_id) || null;
      const data = must(await supabase.from('reviews').update(row).eq('id', Number(req.params.id)).select().single());
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.delete('/reviews/:id', async (req, res) => {
    try { must(await supabase.from('reviews').delete().eq('id', Number(req.params.id))); bust(); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });

  // orders (manual payments)
  admin.get('/orders/:id/receipt', async (req, res) => {
    try {
      const { data: o } = await supabase.from('orders').select('receipt_path').eq('id', Number(req.params.id)).maybeSingle();
      if (!o || !o.receipt_path) return res.status(404).json({ error: 'no_receipt' });
      const { data, error } = await supabase.storage.from(PRIVATE_BUCKET).createSignedUrl(o.receipt_path, 600);
      if (error) throw error;
      res.json({ url: data.signedUrl });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  admin.post('/orders/:id/approve', async (req, res) => {
    try {
      const o = must(await supabase.from('orders').select('*').eq('id', Number(req.params.id)).single());
      const c = o.category_id ? await courseById(o.category_id) : null;
      if (!c) return res.status(400).json({ error: 'الكورس اتمسح' });
      const { data: cur } = await supabase.from('enrollments').select('*').eq('student_id', o.student_id).eq('category_id', c.id).maybeSingle();
      let expires = null;
      if (c.access_days) {
        const start = cur && cur.expires_at && new Date(cur.expires_at) > new Date() ? new Date(cur.expires_at) : new Date();
        expires = new Date(start.getTime() + c.access_days * 864e5).toISOString();
      }
      if (cur) must(await supabase.from('enrollments').update({ expires_at: expires }).eq('student_id', o.student_id).eq('category_id', c.id));
      else must(await supabase.from('enrollments').insert({ student_id: o.student_id, category_id: c.id, expires_at: expires }));
      must(await supabase.from('orders').update({ status: 'approved', decided_at: nowIso(), admin_note: clip(req.body.admin_note, 500) || null }).eq('id', o.id));
      const { data: st } = await supabase.from('students').select('name,username,phone,email').eq('id', o.student_id).maybeSingle();
      const origin = originOf(req);
      const msg = `أهلاً ${st ? st.name : ''} 👋\nتم تأكيد الدفع واشتراكك في «${c.name_ar}» اتفعّل ✅\n\nادخل من هنا: ${origin}/course/${c.slug}\n👤 اسم المستخدم: ${st ? st.username : ''}\n\nبالتوفيق 🌟`;
      if (st && st.email) sendEmail(st.email, `اشتراكك في ${c.name_ar} اتفعّل ✅`, msg);
      res.json({ ok: true, expires_at: expires, whatsapp: st && st.phone ? `https://wa.me/${st.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}` : null });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  admin.post('/orders/:id/reject', async (req, res) => {
    try {
      const o = must(await supabase.from('orders').update({ status: 'rejected', decided_at: nowIso(), admin_note: clip(req.body.admin_note, 500) || null }).eq('id', Number(req.params.id)).select().single());
      const { data: st } = await supabase.from('students').select('name,phone').eq('id', o.student_id).maybeSingle();
      const msg = `أهلاً ${st ? st.name : ''}\nبخصوص دفع «${o.course_name || ''}»: ماقدرناش نأكد التحويل${o.admin_note ? ` (${o.admin_note})` : ''}.\nممكن تبعتلنا صورة إيصال أوضح أو رقم العملية؟`;
      res.json({ ok: true, whatsapp: st && st.phone ? `https://wa.me/${st.phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}` : null });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });
  admin.delete('/orders/:id', async (req, res) => {
    try {
      const { data: o } = await supabase.from('orders').select('receipt_path').eq('id', Number(req.params.id)).maybeSingle();
      must(await supabase.from('orders').delete().eq('id', Number(req.params.id)));
      if (o && o.receipt_path) await supabase.storage.from(PRIVATE_BUCKET).remove([o.receipt_path]);
      res.json({ ok: true });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // certificates
  admin.delete('/certificates/:code', async (req, res) => {
    try { must(await supabase.from('certificates').delete().eq('code', clip(req.params.code, 40))); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });
  admin.post('/certificates', async (req, res) => {
    try {
      const sid = Number(req.body.student_id), cid = Number(req.body.category_id);
      const [{ data: st }, c] = await Promise.all([supabase.from('students').select('id,name').eq('id', sid).maybeSingle(), courseById(cid)]);
      if (!st || !c) return res.status(400).json({ error: 'اختار الطالب والكورس' });
      const { data: ex } = await supabase.from('certificates').select('code').eq('student_id', sid).eq('category_id', cid).maybeSingle();
      if (ex) return res.json({ code: ex.code });
      const code = 'AI-' + new Date().getFullYear() + '-' + crypto.randomBytes(4).toString('hex').toUpperCase();
      must(await supabase.from('certificates').insert({ code, student_id: sid, category_id: cid, student_name: st.name, course_name: c.name_ar }));
      res.json({ code });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // notifications: test every channel / find the Telegram chat id
  admin.post('/test-notify', async (req, res) => {
    const r = await notify(`✅ تجربة: إشعارات الموقع شغالة\n🕒 ${cairo()}`);
    res.json(r);
  });
  admin.post('/telegram-chat-id', async (req, res) => {
    try {
      const sec = await secrets();
      const token = clip(req.body.token, 200) || sec.telegram_token;
      if (!token) return res.status(400).json({ error: 'حط توكن البوت الأول' });
      const r = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, { signal: AbortSignal.timeout(15000) });
      const d = await r.json().catch(() => ({}));
      if (!d.ok) return res.status(400).json({ error: d.description || 'التوكن غلط' });
      const last = (d.result || []).reverse().find((u) => u.message && u.message.chat);
      if (!last) return res.status(404).json({ error: 'ابعت أي رسالة للبوت من تليجرام الأول، وبعدين دوس الزرار تاني' });
      res.json({ chat_id: String(last.message.chat.id), name: [last.message.chat.first_name, last.message.chat.last_name].filter(Boolean).join(' ') || last.message.chat.title || '' });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // ======================= portfolio projects =======================
  const projectUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
  function projectFields(b) {
    return {
      title_ar: clip(b.title_ar, 200), title_en: clip(b.title_en, 200), desc_ar: clip(b.desc_ar, 3000), desc_en: clip(b.desc_en, 3000),
      tags: clip(b.tags, 300), link: /^https?:\/\//i.test(b.link || '') ? clip(b.link, 1000) : '',
      sort_order: Number(b.sort_order) || 0, published: truthy(b.published),
    };
  }
  admin.post('/projects', projectUpload.single('image'), async (req, res) => {
    try {
      const row = projectFields(req.body);
      if (!row.title_ar) return res.status(400).json({ error: 'اكتب عنوان الشغل' });
      if (req.file) { const u = await ctx.uploadTo(ctx.PUBLIC_BUCKET, req.file, 'projects'); row.image_url = u.url; row.image_path = u.path; }
      const data = must(await supabase.from('projects').insert(row).select().single());
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.put('/projects/:id', projectUpload.single('image'), async (req, res) => {
    try {
      const id = Number(req.params.id);
      const old = must(await supabase.from('projects').select('*').eq('id', id).single());
      const row = projectFields(req.body);
      if (!row.title_ar) return res.status(400).json({ error: 'اكتب عنوان الشغل' });
      const rm = [];
      if (req.file) { const u = await ctx.uploadTo(ctx.PUBLIC_BUCKET, req.file, 'projects'); row.image_url = u.url; row.image_path = u.path; rm.push(old.image_path); }
      else if (truthy(req.body.remove_image)) { row.image_url = null; row.image_path = null; rm.push(old.image_path); }
      const data = must(await supabase.from('projects').update(row).eq('id', id).select().single());
      await ctx.removeFrom(ctx.PUBLIC_BUCKET, rm);
      bust(); res.json(data);
    } catch (e) { res.status(400).json({ error: e.message }); }
  });
  admin.delete('/projects/:id', async (req, res) => {
    try {
      const { data: old } = await supabase.from('projects').select('image_path').eq('id', Number(req.params.id)).maybeSingle();
      must(await supabase.from('projects').delete().eq('id', Number(req.params.id)));
      if (old) await ctx.removeFrom(ctx.PUBLIC_BUCKET, [old.image_path]);
      bust(); res.json({ ok: true });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // CV file (public download)
  const cvUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
  admin.post('/cv', cvUpload.single('cv'), async (req, res) => {
    try {
      const cur = await settingsData();
      const next = { ...cur };
      if (truthy(req.body.remove)) { await ctx.removeFrom(ctx.PUBLIC_BUCKET, [cur.cv_path]); next.cv_url = null; next.cv_path = null; next.cv_name = null; }
      else {
        if (!req.file) return res.status(400).json({ error: 'اختار ملف الـ CV' });
        const u = await ctx.uploadTo(ctx.PUBLIC_BUCKET, req.file, 'cv');
        if (cur.cv_path) await ctx.removeFrom(ctx.PUBLIC_BUCKET, [cur.cv_path]);
        Object.assign(next, { cv_url: u.url, cv_path: u.path, cv_name: req.file.originalname });
      }
      must(await supabase.from('settings').upsert({ id: 1, data: next }));
      bust(); res.json({ cv_url: next.cv_url, cv_name: next.cv_name });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  // ======================= visit statistics =======================
  const COUNTRY_BY_TZ = {
    'Africa/Cairo': 'EG', 'Asia/Riyadh': 'SA', 'Asia/Dubai': 'AE', 'Asia/Kuwait': 'KW', 'Asia/Qatar': 'QA', 'Asia/Bahrain': 'BH',
    'Asia/Muscat': 'OM', 'Asia/Amman': 'JO', 'Asia/Baghdad': 'IQ', 'Asia/Beirut': 'LB', 'Africa/Khartoum': 'SD', 'Africa/Tripoli': 'LY',
    'Africa/Tunis': 'TN', 'Africa/Algiers': 'DZ', 'Africa/Casablanca': 'MA', 'Europe/London': 'GB', 'Europe/Berlin': 'DE', 'Europe/Paris': 'FR',
    'America/New_York': 'US', 'America/Chicago': 'US', 'America/Los_Angeles': 'US', 'Asia/Aden': 'YE', 'Asia/Damascus': 'SY', 'Asia/Gaza': 'PS', 'Asia/Hebron': 'PS',
  };
  const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|monitor|uptime|headless/i;
  app.post('/api/track', rateLimit(120, 60 * 60 * 1000, 'track'), async (req, res) => {
    res.json({ ok: true });
    try {
      if (!supabase || BOT.test(req.get('user-agent') || '')) return;
      const ua = req.get('user-agent') || '';
      const tz = clip(req.body.tz, 60);
      let ref = '';
      try { ref = req.body.ref ? new URL(req.body.ref).hostname.replace(/^www\./, '') : ''; } catch { ref = ''; }
      if (ref && req.get('host') && ref === req.get('host').replace(/^www\./, '')) ref = '';
      await supabase.from('visits').insert({
        path: clip(req.body.path, 200) || '/', course_id: Number(req.body.course_id) || null,
        visitor: crypto.createHash('sha256').update(clip(req.body.vid, 80) + '|visits').digest('hex').slice(0, 16),
        country: COUNTRY_BY_TZ[tz] || (tz ? tz.split('/')[0] : ''), device: /mobile|android|iphone|ipad/i.test(ua) ? 'mobile' : 'desktop',
        referrer: clip(ref, 120),
      });
    } catch { /* never break the page for stats */ }
  });
  admin.get('/stats', async (req, res) => {
    try {
      const days = Math.max(1, Math.min(180, Number(req.query.days) || 30));
      const since = new Date(Date.now() - days * 864e5).toISOString();
      const { data, error } = await supabase.from('visits').select('path,course_id,visitor,country,device,referrer,created_at').gte('created_at', since).order('created_at', { ascending: false }).limit(50000);
      if (error) throw error;
      // keep the table small: drop visits older than a year
      supabase.from('visits').delete().lt('created_at', new Date(Date.now() - 365 * 864e5).toISOString()).then(() => {}, () => {});
      const count = (key) => { const m = {}; data.forEach((v) => { const k = v[key] || ''; if (k) m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 12); };
      const byDay = {};
      data.forEach((v) => {
        const d = new Date(v.created_at).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
        byDay[d] = byDay[d] || { views: 0, visitors: new Set() };
        byDay[d].views++; byDay[d].visitors.add(v.visitor);
      });
      const series = [];
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(Date.now() - i * 864e5).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
        series.push({ day: d, views: byDay[d] ? byDay[d].views : 0, visitors: byDay[d] ? byDay[d].visitors.size : 0 });
      }
      res.json({
        days, views: data.length, visitors: new Set(data.map((v) => v.visitor)).size,
        series, countries: count('country'), devices: count('device'), referrers: count('referrer'),
        courses: count('course_id').map(([id, n]) => [Number(id), n]),
      });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  return { notify, secrets, meExtras, cleanPrices, sendEmail, CURRENCIES };
};
