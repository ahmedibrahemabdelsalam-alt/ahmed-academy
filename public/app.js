(() => {
  // ======================= text =======================
  const I18N = {
    ar: {
      nav_courses: 'الكورسات', nav_schedule: 'المواعيد', nav_templates: 'التمبلتات', nav_about: 'عنّي', nav_contact: 'تواصل',
      login: 'دخول', learn: 'اتعلّم', hello: (n) => `أهلاً 👋 أنا ${n}`,
      cta_courses: 'تصفّح الكورسات', cta_free: 'ابدأ مجانًا', cta_request: 'اطلب دلوقتي',
      courses_kicker: 'تعلّم خطوة بخطوة', courses_title: 'الكورسات',
      courses_sub: 'الكورسات المجانية مفتوحة للكل، والكورسات المقفولة بتتفتح للمشتركين بعد تسجيل الدخول.',
      course_search: 'دوّر على كورس…', af_all: 'كل الكورسات', af_free: 'المجانية', af_paid: 'بالاشتراك', af_mine: 'كورساتي',
      course_none: 'مفيش كورسات بالفلتر ده.', all: 'الكل', other_group: 'كورسات تانية', all_courses: 'كل الكورسات', n_courses: (n) => `${n} كورس`, share_topic: 'انسخ لينك القسم ده', sections: 'الأقسام', back: 'رجوع', n_sub: (n) => `${n} قسم فرعي`, all_courses_t: 'كل الكورسات', courses_in: (n) => `كورسات ${n}`, search_res: 'نتايج البحث', empty_topic: 'الكورسات هتنزل هنا قريب 👀', pick_section: 'اختار القسم اللي يهمك',
      sched_kicker: 'محاضرات لايف', sched_title: 'المواعيد القادمة',
      sched_sub: (z) => `كل المواعيد ظاهرة بتوقيت ${z}${''}، وكمان بتوقيتك.`,
      sched_empty: 'مفيش محاضرات متحددة دلوقتي — تابع الصفحة أو اسأل المساعد.',
      tpl_kicker: 'جاهزة للاستخدام', tpl_title: 'التمبلتات', tpl_sub: 'ملفات وداشبوردات جاهزة توفّر عليك ساعات شغل.',
      tpl_empty: 'التمبلتات هتنزل قريب 👀 — لو محتاج تمبلت معين اطلبه.', tpl_none: 'مفيش نتايج للبحث ده.',
      search_ph: 'دوّر على تمبلت…', sort_new: 'الأحدث', sort_popular: 'الأكثر مشاهدة', sort_free: 'المجاني الأول',
      about_kicker: 'المدرّب', contact_title: 'عايز تشترك، أو محتاج كورس خاص أو داشبورد لشركتك؟',
      contact_sub: 'ابعتلي طلبك وهيوصلني على واتساب فورًا وهرد عليك.',
      st_courses: 'كورس', st_lessons: 'درس', st_templates: 'تمبلت', st_students: 'متدرب', st_years: 'سنين خبرة',
      lessons_n: (n) => `${n} درس`, free_n: (n) => `${n} مجاني`, tpl_n: (n) => `${n} تمبلت`, soon: 'قريبًا',
      start: 'ابدأ ←', continue: 'كمّل ←', details: 'التفاصيل ←', views: (n) => `${n} مشاهدة`,
      b_free: 'مجاني', b_paid: '🔒 بالاشتراك', b_enrolled: '✓ مشترك', b_members: '👥 للمشتركين',
      subscribe: 'اشترك في الكورس', enrolled: '✓ مشترك',
      t_overview: 'نظرة عامة', t_lessons: 'الدروس', t_schedule: 'المواعيد', t_templates: 'التمبلتات',
      you_learn: 'هتتعلّم إيه', m_lessons: 'الدروس', m_free: 'معاينة مجانية', m_level: 'المستوى', m_price: 'السعر', m_access: 'الوصول',
      acc_free: 'مجاني للكل', acc_paid: 'بالاشتراك', acc_mine: 'متاح ليك ✓',
      start_first: '▶ ابدأ أول درس', watch_free: '▶ شوف الدروس المجانية', have_account: 'عندي اشتراك — دخول',
      next_session: 'المحاضرة الجاية', no_course_sessions: 'مفيش مواعيد متحددة للكورس ده دلوقتي.', no_course_tpls: 'مفيش تمبلتات للكورس ده لسه.',
      prev: '→ السابق', next: 'التالي ←', progress: (d, t) => `خلصت ${d} من ${t}`,
      locked_t: 'الدرس ده للمشتركين بس', locked_s: 'اشترك في الكورس وهيوصلك يوزر وباسورد على واتساب.',
      locked_in: 'إنت داخل بحساب مش مشترك في الكورس ده.', unlock: '🔓 اشترك', no_lessons: 'الدروس هتنزل قريب',
      no_lessons_s: 'سجّل اهتمامك وهبلغك أول ما الكورس ينزل.', notify_me: '🔔 بلّغني',
      free: 'مجاني', locked: '🔒', open_link: 'افتح اللينك', download: 'تحميل الملف', watch: 'شاهد', attach: 'ملف الدرس',
      req_template: '🛒 اطلب التمبلت', ask: '💬 استفسر', share: 'مشاركة', copied: 'اتنسخ اللينك ✓',
      live_now: '🔴 لايف دلوقتي', starts_in: (s) => `بعد ${s}`, ended: 'خلصت',
      d: 'يوم', h: 'ساعة', m: 'دقيقة', and: ' و ', your_time: 'توقيتك', min: 'دقيقة',
      join: '🎥 ادخل المحاضرة', add_cal: '📅 أضف لتقويمك', sub_to_join: '🔒 اشترك عشان تحضر',
      login_title: 'دخول المشتركين', login_sub: 'ادخل باليوزر والباسورد اللي وصلوك على واتساب.',
      username: 'اسم المستخدم', password: 'الباسورد', no_account: 'لسه مش مشترك؟', ask_sub: 'اطلب اشتراك',
      bad_login: 'اليوزر أو الباسورد غلط.', inactive: 'الحساب ده متوقف — كلّمني على واتساب.', welcome: (n) => `أهلاً ${n} 👋`,
      my_courses: 'كورساتي', my_sessions: 'محاضراتي القادمة', no_my_courses: 'لسه مش مشترك في كورسات.', no_my_sessions: 'مفيش محاضرات قادمة.',
      expires: (d) => `ينتهي ${d}`, change_pw: 'تغيير الباسورد', cur_pw: 'الباسورد الحالي', new_pw: 'الباسورد الجديد (6 حروف على الأقل)',
      save: 'حفظ', pw_ok: 'اتغيّر ✅', pw_wrong: 'الباسورد الحالي غلط.', pw_short: 'الباسورد الجديد قصير.', logout: 'تسجيل خروج', logged_out: 'اتسجّل خروجك',
      req_title: 'ابعت طلبك', req_name: 'الاسم', req_phone: 'رقم الواتساب', req_msg: 'طلبك / رسالتك', req_send: 'إرسال على واتساب',
      req_ok: 'تم الإرسال ✅ هتواصل معاك على واتساب قريب.', req_err: 'حصلت مشكلة، جرّب تاني.',
      req_invalid: 'اكتب اسمك ورقم واتساب صحيح.', req_many: 'بعت طلبات كتير، استنى شوية.',
      q_course: ['عايز أشترك في الكورس', 'السعر والمواعيد؟', 'أونلاين ولا حضوري؟'],
      q_template: ['عايز أشتري التمبلت', 'محتاج تعديل عليه', 'ينفع على بياناتي؟'],
      q_general: ['عايز أشترك', 'كورس خاص', 'داشبورد لشركتي'],
      chat_title: 'المساعد الذكي', chat_status: 'متاح دلوقتي', chat_ph: 'اسألني عن أي حاجة…',
      chat_hi: 'أهلاً 👋 أنا المساعد. أقدر أساعدك تختار الكورس المناسب، وأقولك مواعيد المحاضرات بتوقيت مصر والسعودية، وأجاوب على أسئلتك.',
      chat_err: 'معلش، المساعد مش متاح دلوقتي. ممكن تبعت طلبك من زرار "اطلب دلوقتي".',
      chat_s: ['أبدأ بأنهي كورس؟', 'إيه الكورسات المجانية؟', 'إمتى المحاضرة الجاية؟'],
    },
    en: {
      nav_courses: 'Courses', nav_schedule: 'Schedule', nav_templates: 'Templates', nav_about: 'About', nav_contact: 'Contact',
      login: 'Log in', learn: 'Learn', hello: (n) => `Hi 👋 I'm ${n}`,
      cta_courses: 'Browse courses', cta_free: 'Start free', cta_request: 'Request now',
      courses_kicker: 'Learn step by step', courses_title: 'Courses',
      courses_sub: 'Free courses are open to everyone; locked courses open for subscribers after logging in.',
      course_search: 'Search courses…', af_all: 'All courses', af_free: 'Free', af_paid: 'Subscription', af_mine: 'My courses',
      course_none: 'No courses match this filter.', all: 'All', other_group: 'Other courses', all_courses: 'All courses', n_courses: (n) => `${n} courses`, share_topic: 'Copy link to this section', sections: 'Sections', back: 'Back', n_sub: (n) => `${n} sub-sections`, all_courses_t: 'All courses', courses_in: (n) => `${n} courses`, search_res: 'Search results', empty_topic: 'Courses are coming here soon 👀', pick_section: 'Pick the section you want',
      sched_kicker: 'Live sessions', sched_title: 'Upcoming schedule',
      sched_sub: (z) => `All times are shown in ${z}, and in your own time zone.`,
      sched_empty: 'No sessions scheduled right now — check back soon or ask the assistant.',
      tpl_kicker: 'Ready to use', tpl_title: 'Templates', tpl_sub: 'Ready-made files and dashboards that save you hours.',
      tpl_empty: 'Templates are coming soon 👀 — need a specific one? Request it.', tpl_none: 'No results for this search.',
      search_ph: 'Search templates…', sort_new: 'Newest', sort_popular: 'Most viewed', sort_free: 'Free first',
      about_kicker: 'Your instructor', contact_title: 'Want to subscribe, or need a private course or a company dashboard?',
      contact_sub: 'Send your request — it reaches me on WhatsApp instantly.',
      st_courses: 'Courses', st_lessons: 'Lessons', st_templates: 'Templates', st_students: 'Students', st_years: 'Years exp.',
      lessons_n: (n) => `${n} lessons`, free_n: (n) => `${n} free`, tpl_n: (n) => `${n} templates`, soon: 'Coming soon',
      start: 'Start →', continue: 'Continue →', details: 'Details →', views: (n) => `${n} views`,
      b_free: 'Free', b_paid: '🔒 Subscription', b_enrolled: '✓ Enrolled', b_members: '👥 Members',
      subscribe: 'Subscribe', enrolled: '✓ Enrolled',
      t_overview: 'Overview', t_lessons: 'Lessons', t_schedule: 'Schedule', t_templates: 'Templates',
      you_learn: "What you'll learn", m_lessons: 'Lessons', m_free: 'Free preview', m_level: 'Level', m_price: 'Price', m_access: 'Access',
      acc_free: 'Free for all', acc_paid: 'Subscription', acc_mine: 'Unlocked for you ✓',
      start_first: '▶ Start first lesson', watch_free: '▶ Watch free lessons', have_account: 'I have a subscription — log in',
      next_session: 'Next session', no_course_sessions: 'No sessions scheduled for this course yet.', no_course_tpls: 'No templates for this course yet.',
      prev: '← Previous', next: 'Next →', progress: (d, t) => `${d} of ${t} done`,
      locked_t: 'This lesson is for subscribers', locked_s: "Subscribe and you'll get a username and password on WhatsApp.",
      locked_in: "Your account isn't subscribed to this course.", unlock: '🔓 Subscribe', no_lessons: 'Lessons coming soon',
      no_lessons_s: "Register your interest and I'll tell you when it launches.", notify_me: '🔔 Notify me',
      free: 'Free', locked: '🔒', open_link: 'Open link', download: 'Download file', watch: 'Watch', attach: 'Lesson file',
      req_template: '🛒 Request template', ask: '💬 Ask', share: 'Share', copied: 'Link copied ✓',
      live_now: '🔴 Live now', starts_in: (s) => `in ${s}`, ended: 'Ended',
      d: 'd', h: 'h', m: 'min', and: ' ', your_time: 'Your time', min: 'min',
      join: '🎥 Join session', add_cal: '📅 Add to calendar', sub_to_join: '🔒 Subscribe to attend',
      login_title: 'Student login', login_sub: 'Use the username and password you received on WhatsApp.',
      username: 'Username', password: 'Password', no_account: 'Not subscribed yet?', ask_sub: 'Request a subscription',
      bad_login: 'Wrong username or password.', inactive: 'This account is paused — contact me on WhatsApp.', welcome: (n) => `Welcome ${n} 👋`,
      my_courses: 'My courses', my_sessions: 'My upcoming sessions', no_my_courses: 'No subscriptions yet.', no_my_sessions: 'No upcoming sessions.',
      expires: (d) => `Expires ${d}`, change_pw: 'Change password', cur_pw: 'Current password', new_pw: 'New password (min 6 chars)',
      save: 'Save', pw_ok: 'Changed ✅', pw_wrong: 'Current password is wrong.', pw_short: 'New password is too short.', logout: 'Log out', logged_out: 'Logged out',
      req_title: 'Send a request', req_name: 'Name', req_phone: 'WhatsApp number', req_msg: 'Your request / message', req_send: 'Send to WhatsApp',
      req_ok: "Sent ✅ I'll contact you on WhatsApp soon.", req_err: 'Something went wrong, try again.',
      req_invalid: 'Enter your name and a valid WhatsApp number.', req_many: 'Too many requests, please wait a bit.',
      q_course: ['I want to subscribe', 'Price and schedule?', 'Online or in person?'],
      q_template: ['I want to buy it', 'I need it customized', 'Will it work with my data?'],
      q_general: ['I want to subscribe', 'Private course', 'Company dashboard'],
      chat_title: 'AI Assistant', chat_status: 'Online now', chat_ph: 'Ask me anything…',
      chat_hi: "Hi 👋 I'm the assistant. I can help you pick a course, tell you session times in Egypt & Saudi time, and answer your questions.",
      chat_err: 'Sorry, the assistant is unavailable right now. You can use the "Request now" button.',
      chat_s: ['Which course should I start with?', 'Which courses are free?', 'When is the next session?'],
    },
  };
  const DEFAULT_ZONES = [
    { tz: 'Africa/Cairo', ar: 'مصر', en: 'Egypt', flag: '🇪🇬' },
    { tz: 'Asia/Riyadh', ar: 'السعودية', en: 'Saudi Arabia', flag: '🇸🇦' },
  ];

  // ======================= utils =======================
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '');
  const ytId = (u) => (String(u || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/) || [])[1] || null;
  const driveId = (u) => (String(u || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/) || [])[1] || null;
  const shortName = (c) => L(c, 'name').replace(/^(كورس|Course)\s+/i, '').replace(/\s+Course$/i, '');

  let lang = store.get('lang', 'ar');
  const t = (k, ...a) => { const v = I18N[lang][k]; return typeof v === 'function' ? v(...a) : v ?? k; };
  const L = (o, base) => (o && (o[`${base}_${lang}`] || o[`${base}_${lang === 'ar' ? 'en' : 'ar'}`])) || '';
  const locale = () => (lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB');
  const myTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return 'UTC'; } })();

  let profile = {}, cats = [], items = [], sessions = [], topics = [];
  let me = null;
  let watched = new Set(store.get('watched', []));
  const viewed = new Set();
  let topicSel = null, accessFilter = 'all', courseQuery = '';
  let tplFilter = 'all', tplQuery = '', tplSort = 'new';

  const zones = () => (profile.timezones && profile.timezones.length ? profile.timezones : DEFAULT_ZONES);
  const catById = (id) => cats.find((c) => c.id === id);
  const lessonsOf = (cid) => items.filter((i) => i.section === 'video' && i.category_id === cid);
  const templates = () => items.filter((i) => i.section === 'template');
  const thumbOf = (i) => i.thumb_url || (i.link && ytId(i.link) ? `https://i.ytimg.com/vi/${ytId(i.link)}/hqdefault.jpg` : '');
  const fileUrl = (i) => `/api/file/${i.id}`;
  const upcoming = (list = sessions) => list.filter((s) => new Date(s.starts_at).getTime() + s.duration_min * 6e4 > Date.now());
  const courseState = (c) => (c.is_free ? 'free' : c.enrolled ? 'enrolled' : 'paid');

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove('show'), 2200);
  }
  async function share(url) {
    try {
      if (navigator.share && matchMedia('(max-width: 820px)').matches) return await navigator.share({ url });
      await navigator.clipboard.writeText(url);
      toast(t('copied'));
    } catch {}
  }
  function countView(id) {
    if (viewed.has(id)) return;
    viewed.add(id);
    fetch('/api/view/' + id, { method: 'POST' }).catch(() => {});
  }
  function markWatched(id) {
    if (watched.has(id)) return;
    watched.add(id);
    store.set('watched', [...watched]);
    if (me) fetch('/api/me/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item_id: id }) }).catch(() => {});
  }

  // ---------- time ----------
  function fmtTime(iso, tz, withDay) {
    const o = { timeZone: tz, hour: 'numeric', minute: '2-digit' };
    if (withDay) Object.assign(o, { weekday: 'short', day: 'numeric', month: 'short' });
    return new Date(iso).toLocaleString(locale(), o);
  }
  function fmtDate(iso, tz, opts) { return new Date(iso).toLocaleDateString(locale(), { timeZone: tz, ...opts }); }
  function tzLabel(z) { return `${z.flag || '🕒'} ${lang === 'ar' ? z.ar || z.en : z.en || z.ar}`; }
  function relTime(ms) {
    const mins = Math.max(1, Math.round(ms / 6e4));
    const d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60), m = mins % 60;
    const parts = [];
    if (d) parts.push(`${d} ${t('d')}`);
    if (h) parts.push(`${h} ${t('h')}`);
    if (!d && m) parts.push(`${m} ${t('m')}`);
    return parts.slice(0, 2).join(t('and'));
  }
  function sessionStatus(s) {
    const start = new Date(s.starts_at).getTime();
    const end = start + s.duration_min * 6e4;
    const now = Date.now();
    if (now >= start && now <= end) return { live: true, text: t('live_now') };
    if (now > end) return { ended: true, text: t('ended') };
    return { text: t('starts_in', relTime(start - now)) };
  }

  function renderClocks() {
    const zs = zones();
    const now = new Date().toISOString();
    let html = zs.map((z) => `<span class="clk"><b>${esc(tzLabel(z))}</b> ${esc(fmtTime(now, z.tz))}</span>`).join('');
    const same = zs.some((z) => fmtTime(now, z.tz) === fmtTime(now, myTz) && fmtDate(now, z.tz, { day: 'numeric' }) === fmtDate(now, myTz, { day: 'numeric' }));
    if (!same) html += `<span class="clk mine"><b>📍 ${t('your_time')}</b> ${esc(fmtTime(now, myTz))}</span>`;
    $('#clocks').innerHTML = html;
    const nx = upcoming()[0];
    const bar = $('#nextLive');
    if (nx) {
      const st = sessionStatus(nx);
      const c = catById(nx.category_id);
      bar.innerHTML = `${st.live ? '<i class="dot"></i>' : '📅'} <span>${esc(L(nx, 'title') || (c ? L(c, 'name') : ''))}</span> · <b>${esc(st.text)}</b>`;
      bar.classList.remove('hidden');
      bar.classList.toggle('is-live', !!st.live);
    } else bar.classList.add('hidden');
  }

  function icsFor(s) {
    const c = catById(s.category_id);
    const d = (x) => new Date(x).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const end = new Date(new Date(s.starts_at).getTime() + s.duration_min * 6e4);
    const title = (L(s, 'title') || (c ? L(c, 'name') : 'Session')).replace(/[,;\n]/g, ' ');
    const body = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Academy//AR', 'BEGIN:VEVENT',
      `UID:session-${s.id}@academy`, `DTSTAMP:${d(new Date())}`, `DTSTART:${d(s.starts_at)}`, `DTEND:${d(end)}`,
      `SUMMARY:${title}`, `DESCRIPTION:${(L(s, 'notes') || '').replace(/\n/g, '\\n').replace(/[,;]/g, ' ')}${s.link ? '\\n' + s.link : ''}`,
      s.link ? `URL:${s.link}` : '', `BEGIN:VALARM`, `TRIGGER:-PT30M`, `ACTION:DISPLAY`, `DESCRIPTION:${title}`, `END:VALARM`,
      'END:VEVENT', 'END:VCALENDAR',
    ].filter(Boolean).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
    a.download = `session-${s.id}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  function sessionCard(s, opts = {}) {
    const c = catById(s.category_id);
    const st = sessionStatus(s);
    const zs = zones();
    const main = zs[0];
    const shownLocal = !zs.some((z) => fmtTime(s.starts_at, z.tz, true) === fmtTime(s.starts_at, myTz, true));
    const times = zs.map((z) => `<span><b>${esc(tzLabel(z))}</b> ${esc(fmtTime(s.starts_at, z.tz, false))}</span>`).join('') +
      (shownLocal ? `<span class="mine"><b>📍 ${t('your_time')}</b> ${esc(fmtTime(s.starts_at, myTz, true))}</span>` : '');
    let action;
    if (s.link) action = `<a class="btn ${st.live ? 'primary' : 'ghost'} sm" href="${esc(s.link)}" target="_blank" rel="noopener">${t('join')}</a>`;
    else if (s.has_link && !s.access) action = `<button class="btn ghost sm" type="button" data-sub-course="${c ? c.id : ''}">${t('sub_to_join')}</button>`;
    else action = '';
    return `<article class="session ${st.live ? 'live' : ''}" style="--c:${esc((c && c.color) || '#107c41')}">
      <div class="s-date">
        <b>${esc(fmtDate(s.starts_at, main.tz, { day: 'numeric' }))}</b>
        <span>${esc(fmtDate(s.starts_at, main.tz, { month: 'short' }))}</span>
        <small>${esc(fmtDate(s.starts_at, main.tz, { weekday: 'long' }))}</small>
      </div>
      <div class="s-body">
        <div class="s-top">
          ${c && !opts.noCourse ? `<button type="button" class="s-course" data-open-course="${esc(c.slug)}">${esc(c.icon)} ${esc(L(c, 'name'))}</button>` : ''}
          <span class="s-status ${st.live ? 'live' : ''}">${esc(st.text)}</span>
        </div>
        <h4>${esc(L(s, 'title') || (c ? L(c, 'name') : ''))}</h4>
        <div class="s-times">${times}<span class="dur">⏱ ${s.duration_min} ${t('min')}</span></div>
        ${L(s, 'notes') ? `<p class="muted s-notes">${esc(L(s, 'notes'))}</p>` : ''}
        <div class="s-actions">${action}<button class="btn ghost sm" type="button" data-ics="${s.id}">${t('add_cal')}</button></div>
      </div>
    </article>`;
  }
  document.addEventListener('click', (e) => {
    const ics = e.target.closest('[data-ics]');
    if (ics) { const s = sessions.find((x) => String(x.id) === ics.dataset.ics); if (s) icsFor(s); }
    const oc = e.target.closest('[data-open-course]');
    if (oc) location.hash = 'course/' + oc.dataset.openCourse;
    const sc = e.target.closest('[data-sub-course]');
    if (sc) openRequest({ category: catById(Number(sc.dataset.subCourse)), kind: 'course' });
  });

  // ======================= language & theme =======================
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$('[data-i18n-ph]').forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
    $('#langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
  }
  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    store.set('lang', lang);
    applyLang();
    renderAll();
    resetChat();
    route();
  });
  const savedTheme = store.get('theme', null);
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $('#themeBtn').addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('theme', next);
  });

  // ======================= hero / about =======================
  function initials() {
    return (profile.name_en || 'Ahmed Ibrahim').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  }
  function renderProfile() {
    const name = L(profile, 'name') || 'Ahmed Ibrahim';
    const site = L(profile, 'site') || name;
    $('#brandName').textContent = site;
    $('#footName').textContent = site;
    document.title = site;
    $('#heroEyebrow').textContent = t('hello', name);
    $('#heroBio').textContent = L(profile, 'bio') || L(profile, 'title');
    const av = safeUrl(profile.avatar_url) || '/ahmed.jpg';
    const avHtml = av ? `<img src="${esc(av)}" alt="${esc(name)}">` : `<span>${esc(initials())}</span>`;
    $('#avatar').innerHTML = avHtml;
    $('#aboutAva').innerHTML = avHtml;
    $('#logo').innerHTML = av ? `<img src="${esc(av)}" alt="">` : esc(initials());
    $('#loginLogo').innerHTML = $('#logo').innerHTML;
    $('#aboutName').textContent = name;
    $('#aboutTitle').textContent = L(profile, 'title');
    $('#aboutBio').textContent = L(profile, 'bio');
    $('#skills').innerHTML = (profile.skills || []).map((s) => `<li>${esc(s)}</li>`).join('');
    const wa = String(profile.whatsapp || '').replace(/[^\d]/g, '');
    const links = [
      ['WhatsApp', wa ? `https://wa.me/${wa}` : ''], ['Email', profile.email ? `mailto:${profile.email}` : ''],
      ['LinkedIn', safeUrl(profile.linkedin)], ['YouTube', safeUrl(profile.youtube)], ['GitHub', safeUrl(profile.github)],
    ].filter((l) => l[1]);
    const lh = links.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join('');
    $('#socials').innerHTML = lh;
    $('#aboutLinks').innerHTML = lh;
    $('#waFab').classList.toggle('hidden', !wa);
    if (wa) $('#waFab').href = `https://wa.me/${wa}`;
    const zs = zones().map((z) => (lang === 'ar' ? z.ar : z.en)).join(lang === 'ar' ? ' و' : ' & ');
    $('#schedSub').textContent = t('sched_sub', zs);
  }

  function renderStats() {
    const s = profile.stats || {};
    const list = [[cats.length, t('st_courses')], [items.filter((i) => i.section === 'video').length, t('st_lessons')], [templates().length, t('st_templates')]];
    if (s.students) list.push([s.students, t('st_students')]);
    if (s.years) list.push([s.years, t('st_years')]);
    $('#stats').innerHTML = list.map(([n, l]) =>
      `<div class="stat"><b data-count="${esc(String(n).replace(/[^\d]/g, '') || 0)}" data-suffix="${esc(String(n).replace(/[\d,]/g, ''))}">0</b><span>${esc(l)}</span></div>`).join('');
    $$('#stats [data-count]').forEach((el) => {
      const target = Number(el.dataset.count), suffix = el.dataset.suffix, t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 1100);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en') + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function renderHeroNext() {
    const nx = upcoming()[0];
    const box = $('#heroNext');
    if (!nx) return box.classList.add('hidden');
    const c = catById(nx.category_id);
    const st = sessionStatus(nx);
    box.innerHTML = `<small>${st.live ? t('live_now') : '📅 ' + t('next_session')}</small>
      <b>${esc(L(nx, 'title') || (c ? L(c, 'name') : ''))}</b>
      <span>${zones().map((z) => `${esc(z.flag || '')} ${esc(fmtTime(nx.starts_at, z.tz, true))}`).join('<br>')}</span>`;
    box.classList.remove('hidden');
    box.onclick = () => document.getElementById('schedule').scrollIntoView({ behavior: 'smooth' });
  }

  let typedTimer;
  function startTyped() {
    clearTimeout(typedTimer);
    const words = cats.length ? cats.map(shortName) : ['Excel', 'Power BI'];
    const el = $('#typed');
    let w = 0, i = 0, del = false;
    const tick = () => {
      const word = words[w % words.length];
      i += del ? -1 : 1;
      el.textContent = word.slice(0, i);
      let delay = del ? 40 : 85;
      if (!del && i === word.length) { del = true; delay = 1700; } else if (del && i === 0) { del = false; w++; delay = 300; }
      typedTimer = setTimeout(tick, delay);
    };
    tick();
  }

  // ======================= courses =======================
  // ---------- topic tree ----------
  const tById = (id) => topics.find((x) => x.id === id);
  const tChildren = (pid) => topics.filter((x) => (x.parent_id || null) === (pid || null))
    .sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
  function tDesc(id) {
    const out = new Set([id]);
    let grew = true;
    while (grew) { grew = false; topics.forEach((x) => { if (out.has(x.parent_id) && !out.has(x.id)) { out.add(x.id); grew = true; } }); }
    return out;
  }
  function tPath(id) {
    const out = [], seen = new Set();
    let x = tById(id);
    while (x && !seen.has(x.id)) { seen.add(x.id); out.unshift(x); x = tById(x.parent_id); }
    return out;
  }
  const inTopic = (c, id) => !id || tDesc(id).has(c.topic_id);
  const tCount = (id) => cats.filter((c) => inTopic(c, id)).length;
  const pathLabel = (c) => tPath(c.topic_id).slice(-2).map((x) => L(x, 'name')).join(' › ');
  const PALETTE = ['#f07c2b', '#8e5cf6', '#e8506d', '#1f9bd7', '#19a35a', '#d29b00', '#0f6cbd', '#d9467a'];
  function tColor(x) {
    if (!x) return 'var(--accent)';
    if (/^#[0-9a-f]{6}$/i.test(x.color || '')) return x.color;
    const sib = tChildren(x.parent_id);
    const i = Math.max(0, sib.findIndex((y) => y.id === x.id));
    const depth = tPath(x.id).length - 1;
    return PALETTE[(i + depth * 3) % PALETTE.length];
  }
  const tGo = (id) => { location.hash = id ? 'topic/' + id : 'courses'; };

  function pillList(list) {
    return `<div class="tlist">` + list.map((x, n) => {
      const cc = tCount(x.id);
      const subs = tChildren(x.id).length;
      const meta = [cc ? t('n_courses', cc) : t('soon'), subs ? t('n_sub', subs) : ''].filter(Boolean).join(' · ');
      return `<button type="button" class="tpill reveal" style="--tc:${esc(tColor(x))};--d:${n * 60}ms" data-t="${x.id}">
        <span class="tdot" aria-hidden="true"></span>
        <span class="tico">${esc(x.icon || '📁')}</span>
        <span class="tbody"><b>${esc(L(x, 'name'))}</b><small>${esc(meta)}</small></span>
      </button>`;
    }).join('') + `</div>`;
  }

  function renderGroupFilters() {
    if (topicSel && !tById(topicSel)) topicSel = null;
    const box = $('#topicView');
    const searching = !!courseQuery;
    let html = '';
    if (topicSel) {
      const sel = tById(topicSel);
      const path = tPath(topicSel);
      html += `<div class="topic-head" style="--tc:${esc(tColor(sel))}">
        <div class="th-top">
          <button type="button" class="th-back" data-t="${sel.parent_id || ''}">${lang === 'ar' ? '→' : '←'} ${t('back')}</button>
          <div class="crumbs"><button type="button" data-t="">🏠 ${t('all_courses')}</button>` +
            path.map((x) => `<span class="sep">›</span><button type="button" data-t="${x.id}" class="${x.id === topicSel ? 'on' : ''}">${esc(L(x, 'name'))}</button>`).join('') +
          `</div>
          <button type="button" class="crumb-share" data-tshare title="${esc(t('share_topic'))}">🔗</button>
        </div>
        <div class="th-main"><span class="tico big">${esc(sel.icon || '📁')}</span>
          <div><h3>${esc(L(sel, 'name'))}</h3>${L(sel, 'desc') ? `<p>${esc(L(sel, 'desc'))}</p>` : ''}
          <small>${t('n_courses', tCount(sel.id))}${tChildren(sel.id).length ? ' · ' + t('n_sub', tChildren(sel.id).length) : ''}</small></div></div>
      </div>`;
    }
    const kids = tChildren(topicSel);
    if (kids.length && !searching) {
      html += `<h4 class="tlist-title">${topicSel ? t('sections') : t('pick_section')}</h4>` + pillList(kids);
    }
    box.innerHTML = html;
    $('#accessFilter').querySelector('[value=mine]').hidden = !me;
    observeReveal();
  }
  // which courses the grid shows, and its title
  function gridScope() {
    if (courseQuery) return { title: t('search_res'), match: (c) => inTopic(c, topicSel) };
    if (!topicSel) return { title: t('all_courses_t'), match: () => true };
    const sel = tById(topicSel);
    const hasKids = tChildren(topicSel).length > 0;
    return { title: t('courses_in', L(sel, 'name')), match: (c) => (hasKids ? c.topic_id === topicSel : inTopic(c, topicSel)), hideIfEmpty: hasKids };
  }
  function selectTopic(id, scroll) {
    topicSel = id || null;
    renderGroupFilters();
    renderCourses();
    if (scroll) document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
  }
  function renderCourses() {
    const q = courseQuery.toLowerCase();
    const scope = gridScope();
    const list = cats.filter((c) =>
      scope.match(c) &&
      (accessFilter === 'all' || (accessFilter === 'free' && c.is_free) || (accessFilter === 'paid' && !c.is_free) || (accessFilter === 'mine' && c.enrolled)) &&
      (!q || [c.name_ar, c.name_en, c.desc_ar, c.desc_en, ...tPath(c.topic_id).flatMap((x) => [x.name_ar, x.name_en])].join(' ').toLowerCase().includes(q)));
    $('#gridTitle').textContent = scope.title;
    const hideAll = !!(scope.hideIfEmpty && !list.length && accessFilter === 'all');
    $('#courseToolbar').classList.toggle('hidden', hideAll && !topicSel);
    $('#gridTitle').classList.toggle('hidden', hideAll);
    $('#courseEmpty').textContent = topicSel && !courseQuery && !tCount(topicSel) ? t('empty_topic') : t('course_none');
    $('#courseEmpty').classList.toggle('hidden', list.length > 0 || hideAll);
    $('#courseGrid').innerHTML = list.map((c) => {
      const ls = lessonsOf(c.id);
      const free = ls.filter((l) => l.is_free).length;
      const tp = templates().filter((x) => x.category_id === c.id).length;
      const done = ls.filter((l) => watched.has(l.id)).length;
      const pct = ls.length ? Math.round((done / ls.length) * 100) : 0;
      const nx = upcoming().find((s) => s.category_id === c.id);
      const state = courseState(c);
      const badge = state === 'free' ? `<span class="cbadge free">${t('b_free')}</span>` : state === 'enrolled' ? `<span class="cbadge mine">${t('b_enrolled')}</span>` : `<span class="cbadge lock">${t('b_paid')}</span>`;
      const cover = safeUrl(c.cover_url);
      return `<button class="course reveal" type="button" style="--c:${esc(c.color || '#107c41')}" data-course="${esc(c.slug)}">
        <div class="course-cover">
          <div class="cbadges">${L(c, 'level') ? `<span class="course-level">${esc(L(c, 'level'))}</span>` : '<span></span>'}${badge}</div>
          ${cover ? `<img src="${esc(cover)}" alt="" loading="lazy">` : `<span class="big-ico">${esc(c.icon || '📘')}</span>`}
        </div>
        <div class="course-body">
          ${pathLabel(c) ? `<span class="cgroup">${esc(pathLabel(c))}</span>` : ''}
          <h4>${esc(L(c, 'name'))}</h4>
          <p>${esc(L(c, 'desc'))}</p>
          <div class="course-meta">
            ${ls.length ? `<span>🎬 ${t('lessons_n', ls.length)}</span>` : `<span class="soon">${t('soon')}</span>`}
            ${free && state === 'paid' ? `<span>🎁 ${t('free_n', free)}</span>` : ''}
            ${tp ? `<span>🧩 ${t('tpl_n', tp)}</span>` : ''}
          </div>
          ${nx ? `<div class="cnext">📅 ${esc(fmtTime(nx.starts_at, zones()[0].tz, true))} <small>${esc(zones()[0].flag || '')}</small></div>` : ''}
          ${done ? `<div class="mini-bar"><i style="width:${pct}%"></i></div>` : ''}
          <div class="course-foot">
            ${c.price && state === 'paid' ? `<span class="price">${esc(c.price)}</span>` : '<span></span>'}
            <span class="go">${done ? t('continue') : t('details')}</span>
          </div>
        </div>
      </button>`;
    }).join('');
    observeReveal();
  }
  $('#topicView').addEventListener('click', (e) => {
    if (e.target.closest('[data-tshare]')) return share(location.origin + location.pathname + '#topic/' + topicSel);
    const b = e.target.closest('[data-t]');
    if (b) tGo(Number(b.dataset.t) || null);
  });
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-goto-topic]');
    if (!g) return;
    $$('.modal').forEach((m) => !m.classList.contains('hidden') && closeModal(m));
    tGo(Number(g.dataset.gotoTopic));
  });
  $('#courseSearch').addEventListener('input', (e) => { courseQuery = e.target.value.trim(); renderGroupFilters(); renderCourses(); });
  $('#accessFilter').addEventListener('change', (e) => { accessFilter = e.target.value; renderCourses(); });
  $('#courseGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-course]');
    if (b) location.hash = 'course/' + b.dataset.course;
  });
  $('#freeCta').addEventListener('click', () => {
    accessFilter = 'free';
    $('#accessFilter').value = 'free';
    renderCourses();
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
  });

  // ======================= course page =======================
  let current = { cat: null, lessons: [], idx: 0 };

  function embedFor(it) {
    const yt = ytId(it.link);
    if (yt) return `<iframe src="https://www.youtube-nocookie.com/embed/${yt}?rel=0&modestbranding=1" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    const dr = driveId(it.link);
    if (dr) return `<iframe src="https://drive.google.com/file/d/${dr}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    if (it.is_video_file) return `<video src="${fileUrl(it)}" controls preload="metadata" controlsList="nodownload"></video>`;
    if (safeUrl(it.link)) return `<div class="nolesson"><div><a class="btn light" href="${esc(it.link)}" target="_blank" rel="noopener">▶ ${t('watch')}</a></div></div>`;
    return '';
  }

  function setCTab(name) {
    $$('#cTabs [data-ctab]').forEach((b) => b.classList.toggle('on', b.dataset.ctab === name));
    $$('#courseModal [data-cpane]').forEach((p) => p.classList.toggle('hidden', p.dataset.cpane !== name));
    if (name !== 'lessons') $('#pStage').innerHTML = '';
    else renderLesson();
  }
  $('#cTabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ctab]');
    if (!b) return;
    if (b.dataset.ctab === 'lessons') history.replaceState(null, '', `#course/${current.cat.slug}/${(current.lessons[current.idx] || {}).id || ''}`.replace(/\/$/, ''));
    else history.replaceState(null, '', `#course/${current.cat.slug}`);
    setCTab(b.dataset.ctab);
  });

  function openCourse(slug, lessonId) {
    const cat = cats.find((c) => c.slug === slug);
    if (!cat) return;
    const lessons = lessonsOf(cat.id);
    let idx = lessons.findIndex((l) => String(l.id) === String(lessonId));
    if (idx < 0) {
      const firstOpen = lessons.findIndex((l) => l.access && !watched.has(l.id));
      idx = firstOpen >= 0 ? firstOpen : 0;
    }
    current = { cat, lessons, idx };
    const ico = $('#pIcon');
    ico.textContent = cat.icon || '📘';
    ico.style.background = cat.color || 'var(--accent)';
    $('#pTitle').textContent = L(cat, 'name');
    const state = courseState(cat);
    $('#pEnroll').classList.toggle('hidden', state !== 'paid');
    $('#pEnrolled').classList.toggle('hidden', state !== 'enrolled');
    renderOverview();
    renderProgress();
    const cs = sessions.filter((s) => s.category_id === cat.id && upcoming([s]).length);
    $('#courseSessions').innerHTML = cs.length ? cs.map((s) => sessionCard(s, { noCourse: true })).join('') : `<p class="empty">${t('no_course_sessions')}</p>`;
    const tp = templates().filter((x) => x.category_id === cat.id);
    $('#courseTpls').innerHTML = tp.length ? tp.map(tplCard).join('') : `<p class="empty">${t('no_course_tpls')}</p>`;
    $('#cTabs [data-ctab=schedule]').classList.toggle('hidden', !cs.length);
    $('#cTabs [data-ctab=templates]').classList.toggle('hidden', !tp.length);
    showModal('#courseModal');
    setCTab(lessonId ? 'lessons' : 'overview');
  }

  function renderOverview() {
    const c = current.cat;
    const ls = current.lessons;
    const state = courseState(c);
    const free = ls.filter((l) => l.is_free).length;
    const outcomes = (L(c, 'outcomes') || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const nx = upcoming().find((s) => s.category_id === c.id);
    const cover = safeUrl(c.cover_url);
    let cta;
    if (state === 'paid') {
      cta = `<button class="btn primary" type="button" data-sub-course="${c.id}">${t('subscribe')}</button>` +
        (free ? `<button class="btn ghost" type="button" data-go-lessons>${t('watch_free')}</button>` : '') +
        (!me ? `<button class="btn ghost" type="button" data-open-login>${t('have_account')}</button>` : '');
    } else {
      cta = ls.length ? `<button class="btn primary" type="button" data-go-lessons>${watched.size && ls.some((l) => watched.has(l.id)) ? t('continue') : t('start_first')}</button>` : '';
    }
    $('#overviewPane').innerHTML = `
      <div class="ov-hero" style="--c:${esc(c.color || '#107c41')}">
        ${cover ? `<img src="${esc(cover)}" alt="">` : `<span class="big-ico">${esc(c.icon || '📘')}</span>`}
      </div>
      <div class="ov-body">
        <div class="ov-main">
          ${c.topic_id && tPath(c.topic_id).length ? `<div class="ov-path">${tPath(c.topic_id).map((x) => `<button type="button" data-goto-topic="${x.id}">${esc(x.icon || '📁')} ${esc(L(x, 'name'))}</button>`).join('<span>›</span>')}</div>` : ''}
          <p class="ov-desc">${esc(L(c, 'desc'))}</p>
          ${outcomes.length ? `<h4>${t('you_learn')}</h4><ul class="outcomes">${outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
          <div class="item-actions">${cta}</div>
        </div>
        <aside class="ov-side">
          <dl class="meta-grid">
            <div><dt>${t('m_access')}</dt><dd>${state === 'free' ? t('acc_free') : state === 'enrolled' ? t('acc_mine') : t('acc_paid')}</dd></div>
            <div><dt>${t('m_lessons')}</dt><dd>${ls.length || t('soon')}</dd></div>
            ${state === 'paid' && free ? `<div><dt>${t('m_free')}</dt><dd>${free}</dd></div>` : ''}
            ${L(c, 'level') ? `<div><dt>${t('m_level')}</dt><dd>${esc(L(c, 'level'))}</dd></div>` : ''}
            ${c.price && state === 'paid' ? `<div><dt>${t('m_price')}</dt><dd class="price">${esc(c.price)}</dd></div>` : ''}
          </dl>
          ${nx ? `<div class="ov-next"><small>📅 ${t('next_session')}</small><b>${esc(L(nx, 'title') || '')}</b>${zones().map((z) => `<span>${esc(tzLabel(z))} · ${esc(fmtTime(nx.starts_at, z.tz, true))}</span>`).join('')}<em>${esc(sessionStatus(nx).text)}</em></div>` : ''}
        </aside>
      </div>`;
  }
  $('#overviewPane').addEventListener('click', (e) => {
    if (e.target.closest('[data-go-lessons]')) {
      const firstOpen = current.lessons.findIndex((l) => l.access && !watched.has(l.id));
      const anyOpen = current.lessons.findIndex((l) => l.access);
      current.idx = firstOpen >= 0 ? firstOpen : anyOpen >= 0 ? anyOpen : 0;
      setCTab('lessons');
    }
    if (e.target.closest('[data-open-login]')) openLogin();
  });

  function renderProgress() {
    const ls = current.lessons;
    const doneCount = ls.filter((x) => watched.has(x.id)).length;
    $('#pBar').style.width = ls.length ? (doneCount / ls.length) * 100 + '%' : '0';
    $('#pProgress').textContent = ls.length ? t('progress', doneCount, ls.length) : '';
  }

  function renderLesson() {
    const { cat, lessons, idx } = current;
    const stage = $('#pStage');
    const l = lessons[idx];
    $('#lFile').innerHTML = '';
    if (!l) {
      stage.innerHTML = `<div class="nolesson" style="background:${esc(cat.color)}"><div><div style="font-size:52px">${esc(cat.icon)}</div><h4>${t('no_lessons')}</h4><p>${t('no_lessons_s')}</p><button class="btn light" type="button" data-sub-course="${cat.id}">${t('notify_me')}</button></div></div>`;
      $('#lTitle').textContent = '';
      $('#lDesc').textContent = '';
      $('.lesson-nav').classList.add('hidden');
    } else {
      $('.lesson-nav').classList.remove('hidden');
      const playable = l.access && embedFor(l);
      if (playable) {
        stage.innerHTML = playable;
        markWatched(l.id);
        countView(l.id);
      } else if (l.access) {
        stage.innerHTML = `<div class="nolesson" style="background:${esc(cat.color)}"><div><div style="font-size:52px">📄</div><h4>${esc(L(l, 'title'))}</h4></div></div>`;
        markWatched(l.id);
      } else {
        const bg = thumbOf(l);
        stage.innerHTML = `<div class="lock" style="${bg ? `background-image:url('${esc(bg)}')` : `background:${esc(cat.color)}`}"><div>
          <div class="big">🔒</div><h4>${t('locked_t')}</h4><p>${me ? t('locked_in') : t('locked_s')}</p>
          <div class="lock-actions"><button class="btn light" type="button" data-sub-course="${cat.id}">${t('unlock')}</button>
          ${me ? '' : `<button class="btn outline-light" type="button" data-open-login>${t('login')}</button>`}</div></div></div>`;
      }
      if (l.access && l.has_file && !l.is_video_file) {
        $('#lFile').innerHTML = `<a class="btn ghost sm" href="${fileUrl(l)}" target="_blank" rel="noopener">📎 ${t('attach')}${l.file_name ? ' — ' + esc(l.file_name) : ''}</a>`;
      }
      $('#lTitle').textContent = `${idx + 1}. ${L(l, 'title')}`;
      $('#lDesc').textContent = L(l, 'desc');
      $('#lPrev').textContent = t('prev');
      $('#lNext').textContent = t('next');
      $('#lPrev').disabled = idx === 0;
      $('#lNext').disabled = idx >= lessons.length - 1;
      history.replaceState(null, '', `#course/${cat.slug}/${l.id}`);
    }
    $('#lCount').textContent = lessons.length ? t('lessons_n', lessons.length) : '';
    $('#lessonList').innerHTML = lessons.map((x, n) => {
      const done = watched.has(x.id);
      return `<li><button type="button" data-lesson="${n}" class="${n === idx ? 'on' : ''} ${done ? 'done' : ''} ${x.access ? '' : 'locked'}">
        <span class="num">${done ? '✓' : x.access ? n + 1 : '🔒'}</span>
        <span class="lt">${esc(L(x, 'title'))}</span>
        <span class="lm">${x.duration ? esc(x.duration) : ''}${x.is_free && courseState(cat) === 'paid' ? ` · ${t('free')}` : ''}</span>
      </button></li>`;
    }).join('');
    renderProgress();
    const on = $('#lessonList .on');
    if (on) on.scrollIntoView({ block: 'nearest' });
  }
  $('#lessonList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-lesson]');
    if (!b) return;
    current.idx = Number(b.dataset.lesson);
    renderLesson();
    $('.player-main').scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('#lPrev').addEventListener('click', () => { if (current.idx > 0) { current.idx--; renderLesson(); } });
  $('#lNext').addEventListener('click', () => { if (current.idx < current.lessons.length - 1) { current.idx++; renderLesson(); } });
  $('#pEnroll').addEventListener('click', () => openRequest({ category: current.cat, kind: 'course' }));
  $('#pShare').addEventListener('click', () => share(location.href));
  $('#courseModal').addEventListener('click', (e) => {
    if (e.target.closest('[data-open-login]')) openLogin();
    const tp = e.target.closest('[data-tpl]');
    if (tp) location.hash = 'template/' + tp.dataset.tpl;
  });

  // ======================= templates =======================
  function tplCard(x) {
    const c = catById(x.category_id);
    const th = thumbOf(x);
    const hot = x.views >= 10 && [...templates()].sort((a, b) => b.views - a.views).slice(0, 3).some((y) => y.id === x.id);
    const tag = x.access && (x.is_free || (c && (c.is_free || c.enrolled)))
      ? `<span class="badge free">${x.is_free || (c && c.is_free) ? t('free') : t('b_enrolled')}</span>`
      : x.price ? `<span class="badge">${esc(x.price)}</span>` : `<span class="badge">🔒</span>`;
    return `<button class="tpl" type="button" data-tpl="${x.id}" style="--c:${esc((c && c.color) || '#107c41')}">
      <div class="tpl-thumb">
        <div class="badges"><span>${hot ? '<span class="badge hot">🔥</span>' : ''}</span>${tag}</div>
        ${th ? `<img src="${esc(th)}" alt="" loading="lazy">` : `<span class="ph">${esc((c && c.icon) || '🧩')}</span>`}
        <span class="overlay">👁</span>
      </div>
      <div class="tpl-body">
        <h4>${esc(L(x, 'title'))}</h4>
        ${L(x, 'desc') ? `<p>${esc(L(x, 'desc'))}</p>` : ''}
        <div class="tpl-foot"><span>${c ? esc(c.icon) + ' ' + esc(shortName(c)) : ''}</span><span>👁 ${x.views || 0}</span></div>
      </div>
    </button>`;
  }
  function renderTplFilters() {
    const tp = templates();
    const withCount = cats.map((c) => [c, tp.filter((x) => x.category_id === c.id).length]).filter(([, n]) => n > 0);
    $('#tplFilters').innerHTML = `<button class="chip ${tplFilter === 'all' ? 'active' : ''}" data-f="all">${t('all')}<small>${tp.length}</small></button>` +
      withCount.map(([c, n]) => `<button class="chip ${String(tplFilter) === String(c.id) ? 'active' : ''}" data-f="${c.id}">${esc(c.icon)} ${esc(shortName(c))}<small>${n}</small></button>`).join('');
  }
  function renderTemplates() {
    const all = templates();
    const q = tplQuery.toLowerCase();
    const list = all.filter((x) => (tplFilter === 'all' || String(x.category_id) === String(tplFilter)) &&
      (!q || [x.title_ar, x.title_en, x.desc_ar, x.desc_en].join(' ').toLowerCase().includes(q)));
    const byNew = (a, b) => new Date(b.created_at) - new Date(a.created_at);
    if (tplSort === 'popular') list.sort((a, b) => b.views - a.views || byNew(a, b));
    else if (tplSort === 'free') list.sort((a, b) => b.access - a.access || byNew(a, b));
    else list.sort(byNew);
    $('#tplEmpty').textContent = all.length ? t('tpl_none') : t('tpl_empty');
    $('#tplEmpty').classList.toggle('hidden', list.length > 0);
    $('#tplGrid').innerHTML = list.map(tplCard).join('');
  }
  $('#tplFilters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    tplFilter = b.dataset.f;
    renderTplFilters();
    renderTemplates();
  });
  $('#tplSearch').addEventListener('input', (e) => { tplQuery = e.target.value.trim(); renderTemplates(); });
  $('#tplSort').addEventListener('change', (e) => { tplSort = e.target.value; renderTemplates(); });
  $('#tplGrid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tpl]');
    if (b) location.hash = 'template/' + b.dataset.tpl;
  });

  function openTemplate(id) {
    const x = items.find((i) => String(i.id) === String(id) && i.section === 'template');
    if (!x) return;
    const c = catById(x.category_id);
    const th = thumbOf(x);
    const media = x.access && (ytId(x.link) || driveId(x.link)) ? `<div class="media">${embedFor(x)}</div>` : th ? `<div class="media"><img src="${esc(th)}" alt=""></div>` : '';
    $('#tplBody').innerHTML = `
      <p class="kicker">${c ? esc(c.icon) + ' ' + esc(L(c, 'name')) : '🧩'}</p>
      <h3>${esc(L(x, 'title'))}</h3>
      ${media}
      ${L(x, 'desc') ? `<p class="item-desc">${esc(L(x, 'desc'))}</p>` : ''}
      <p class="muted" style="margin:10px 0 0">${x.access ? `<b class="price">${x.is_free || (c && c.is_free) ? t('free') : t('b_enrolled')}</b>` : x.price ? `<b class="price">${esc(x.price)}</b>` : ''} · 👁 ${t('views', (x.views || 0) + 1)}</p>
      <div class="item-actions">
        ${x.access && x.has_file ? `<a class="btn primary" href="${fileUrl(x)}" target="_blank" rel="noopener">⬇ ${t('download')}</a>` : ''}
        ${x.access && safeUrl(x.link) && !ytId(x.link) ? `<a class="btn ghost" href="${esc(x.link)}" target="_blank" rel="noopener">↗ ${t('open_link')}</a>` : ''}
        <button class="btn ${x.access ? 'ghost' : 'primary'}" type="button" data-req-tpl="${x.id}">${x.access ? t('ask') : t('req_template')}</button>
        ${!x.access && !me && c && !c.is_free ? `<button class="btn ghost" type="button" data-open-login>${t('have_account')}</button>` : ''}
        <button class="btn ghost" type="button" data-share>🔗 ${t('share')}</button>
      </div>`;
    countView(x.id);
    showModal('#tplModal');
  }
  $('#tplBody').addEventListener('click', (e) => {
    const r = e.target.closest('[data-req-tpl]');
    if (r) { const x = items.find((i) => String(i.id) === r.dataset.reqTpl); openRequest({ item: x, category: catById(x.category_id), kind: 'template' }); }
    if (e.target.closest('[data-share]')) share(location.href);
    if (e.target.closest('[data-open-login]')) openLogin();
  });

  // ======================= schedule =======================
  function renderSchedule() {
    const list = upcoming().slice(0, 12);
    $('#sessionEmpty').classList.toggle('hidden', list.length > 0);
    $('#sessionList').innerHTML = list.map((s) => sessionCard(s)).join('');
  }

  // ======================= modals & routing =======================
  const STACK = ['#reqModal', '#loginModal'];
  function showModal(id) {
    if (!STACK.includes(id)) $$('.modal').forEach((m) => '#' + m.id !== id && m.classList.add('hidden'));
    $(id).classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(m) {
    m.classList.add('hidden');
    if (m.id === 'courseModal') $('#pStage').innerHTML = '';
    if (m.id === 'tplModal') $('#tplBody').innerHTML = '';
    if (!$$('.modal').some((x) => !x.classList.contains('hidden'))) {
      document.body.style.overflow = '';
      if (/^#(course|template|me)\b/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    }
  }
  $$('.modal').forEach((m) => m.addEventListener('click', (e) => {
    if (e.target === m || e.target.closest('[data-close]')) closeModal(m);
  }));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = $$('.modal').filter((m) => !m.classList.contains('hidden'));
    if (open.length) closeModal(open.find((m) => STACK.includes('#' + m.id)) || open[0]);
  });
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    let m;
    if ((m = h.match(/^course\/([\w-]+)(?:\/(\d+))?$/))) openCourse(m[1], m[2]);
    else if ((m = h.match(/^template\/(\d+)$/))) openTemplate(m[1]);
    else if (h === 'login') openLogin();
    else if ((m = h.match(/^topic\/(\d+)$/))) setTimeout(() => selectTopic(Number(m[1]), true), 50);
    else if (h === 'courses' && topicSel) selectTopic(null, true);
  }
  window.addEventListener('hashchange', route);

  // ======================= auth =======================
  function renderAuth() {
    $('#loginBtn').classList.toggle('hidden', !!me);
    $('#meBtn').classList.toggle('hidden', !me);
    if (me) {
      const first = (me.name || me.username).trim().split(/\s+/)[0];
      $('#meName').textContent = first;
      $('#meAva').textContent = (me.name || me.username).trim()[0].toUpperCase();
    }
  }
  function openLogin() {
    $('#loginForm').reset();
    $('#loginMsg').textContent = '';
    showModal('#loginModal');
    setTimeout(() => $('#loginForm').username.focus(), 60);
  }
  $('#loginBtn').addEventListener('click', openLogin);
  $('[data-eye]').addEventListener('click', () => {
    const i = $('#loginForm').password;
    i.type = i.type === 'password' ? 'text' : 'password';
  });
  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      const r = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: f.username.value.trim(), password: f.password.value }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.status === 429) throw new Error(t('req_many'));
      if (!r.ok) throw new Error(data.error === 'inactive' ? t('inactive') : t('bad_login'));
      me = data;
      (me.progress || []).forEach((id) => watched.add(id));
      store.set('watched', [...watched]);
      closeModal($('#loginModal'));
      toast(t('welcome', (me.name || '').split(' ')[0]));
      await reloadContent();
    } catch (err) {
      $('#loginMsg').textContent = err.message;
      $('#loginMsg').className = 'form-msg err';
    } finally {
      btn.disabled = false;
    }
  });

  function openMe() {
    if (!me) return openLogin();
    $('#meTitle').textContent = me.name;
    $('#meUser').textContent = '@' + me.username;
    $('#meAvaBig').textContent = (me.name || me.username).trim()[0].toUpperCase();
    const mine = cats.filter((c) => c.enrolled);
    $('#myCourses').innerHTML = mine.length ? mine.map((c) => {
      const ls = lessonsOf(c.id);
      const done = ls.filter((l) => watched.has(l.id)).length;
      const en = (me.enrollments || []).find((e) => e.category_id === c.id);
      return `<button type="button" class="my-course" data-open-course="${esc(c.slug)}" style="--c:${esc(c.color)}">
        <span class="course-ico" style="background:${esc(c.color)}">${esc(c.icon)}</span>
        <span class="mc-body"><b>${esc(L(c, 'name'))}</b>
        <span class="mini-bar"><i style="width:${ls.length ? (done / ls.length) * 100 : 0}%"></i></span>
        <small class="muted">${ls.length ? t('progress', done, ls.length) : t('soon')}${en && en.expires_at ? ' · ' + esc(t('expires', fmtDate(en.expires_at, zones()[0].tz, { day: 'numeric', month: 'short', year: 'numeric' }))) : ''}</small></span>
      </button>`;
    }).join('') : `<p class="muted">${t('no_my_courses')}</p>`;
    const mySess = upcoming().filter((s) => mine.some((c) => c.id === s.category_id));
    $('#mySessions').innerHTML = mySess.length ? mySess.map((s) => sessionCard(s)).join('') : `<p class="muted">${t('no_my_sessions')}</p>`;
    $('#pwForm').reset();
    $('#pwMsg').textContent = '';
    showModal('#meModal');
  }
  $('#meBtn').addEventListener('click', openMe);
  $('#pwForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = $('#pwMsg');
    const r = await fetch('/api/me/password', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_password: f.current_password.value, new_password: f.new_password.value }),
    }).catch(() => null);
    const data = r ? await r.json().catch(() => ({})) : {};
    if (r && r.ok) { msg.textContent = t('pw_ok'); msg.className = 'form-msg ok'; f.reset(); }
    else { msg.textContent = data.error === 'wrong_password' ? t('pw_wrong') : data.error === 'too_short' ? t('pw_short') : t('req_err'); msg.className = 'form-msg err'; }
  });
  $('#logoutBtn').addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    me = null;
    closeModal($('#meModal'));
    toast(t('logged_out'));
    if (accessFilter === 'mine') { accessFilter = 'all'; $('#accessFilter').value = 'all'; }
    await reloadContent();
  });

  // ======================= requests =======================
  function openRequest(ctx = {}) {
    const f = $('#reqForm');
    f.reset();
    f.item_id.value = ctx.item ? ctx.item.id : '';
    f.category_id.value = ctx.category ? ctx.category.id : '';
    if (me) f.name.value = me.name || '';
    $('#reqFor').textContent = [ctx.category && L(ctx.category, 'name'), ctx.item && L(ctx.item, 'title')].filter(Boolean).join(' — ');
    $('#reqMsg').textContent = '';
    $('#reqMsg').className = 'form-msg';
    const qs = ctx.kind === 'course' ? t('q_course') : ctx.kind === 'template' ? t('q_template') : t('q_general');
    $('#quickMsgs').innerHTML = qs.map((q) => `<button type="button">${esc(q)}</button>`).join('');
    showModal('#reqModal');
    setTimeout(() => (me ? f.phone : f.name).focus(), 60);
  }
  $('#quickMsgs').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const ta = $('#reqForm').message;
    ta.value = ta.value ? ta.value + '\n' + b.textContent : b.textContent;
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-request]')) openRequest({ kind: 'general' });
  });
  $('#reqForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = $('#reqMsg');
    const btn = f.querySelector('button[type=submit]');
    const payload = Object.fromEntries(new FormData(f));
    if (!payload.name.trim() || !/^[+\d\s\-()]{7,30}$/.test(payload.phone.trim())) { msg.textContent = t('req_invalid'); msg.className = 'form-msg err'; return; }
    btn.disabled = true;
    try {
      const r = await fetch('/api/request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (r.status === 429) throw new Error('many');
      if (!r.ok) throw new Error('fail');
      msg.textContent = t('req_ok'); msg.className = 'form-msg ok';
      f.reset();
      setTimeout(() => closeModal($('#reqModal')), 2200);
    } catch (err) {
      msg.textContent = err.message === 'many' ? t('req_many') : t('req_err');
      msg.className = 'form-msg err';
    } finally {
      btn.disabled = false;
    }
  });

  // ======================= chatbot =======================
  let chatHistory = [];
  const chatLog = $('#chatLog');
  function addMsg(text, who) {
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    if (who.includes('typing')) d.innerHTML = '<span></span><span></span><span></span>';
    else d.textContent = text;
    chatLog.appendChild(d);
    chatLog.scrollTop = chatLog.scrollHeight;
    return d;
  }
  function resetChat() {
    chatHistory = [];
    chatLog.innerHTML = '';
    addMsg(t('chat_hi'), 'bot');
    $('#chatSuggest').innerHTML = t('chat_s').map((s) => `<button type="button">${esc(s)}</button>`).join('');
    $('#chatSuggest').classList.remove('hidden');
  }
  async function sendChat(text) {
    $('#chatSuggest').classList.add('hidden');
    addMsg(text, 'user');
    const typing = addMsg('', 'bot typing');
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, history: chatHistory, lang }) });
      const data = await r.json();
      if (!r.ok || !data.reply) throw new Error();
      typing.remove();
      addMsg(data.reply, 'bot');
      chatHistory.push({ role: 'user', text }, { role: 'model', text: data.reply });
      chatHistory = chatHistory.slice(-10);
    } catch {
      typing.remove();
      addMsg(t('chat_err'), 'bot');
    }
  }
  $('#chatFab').addEventListener('click', () => {
    $('#chatPanel').classList.toggle('hidden');
    $('#chatFab').classList.add('seen');
    if (!chatLog.children.length) resetChat();
    $('#chatInput').focus();
  });
  $('#chatClose').addEventListener('click', () => $('#chatPanel').classList.add('hidden'));
  $('#chatSuggest').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) sendChat(b.textContent); });
  $('#chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('#chatInput');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendChat(text);
  });

  // ======================= scroll effects =======================
  const revealObs = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); } }), { threshold: 0.1 })
    : null;
  function observeReveal() { $$('.reveal:not(.in)').forEach((el) => (revealObs ? revealObs.observe(el) : el.classList.add('in'))); }
  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) $$('#nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['courses', 'schedule', 'templates', 'about', 'contact'].forEach((id) => navObs.observe($('#' + id)));
  }
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    $('#scrollBar').style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + '%';
    $('#toTop').classList.toggle('show', h.scrollTop > 700);
  }, { passive: true });
  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ======================= init =======================
  function renderAll() {
    renderProfile();
    renderAuth();
    renderStats();
    startTyped();
    renderClocks();
    renderHeroNext();
    renderGroupFilters();
    renderCourses();
    renderSchedule();
    renderTplFilters();
    renderTemplates();
    observeReveal();
  }
  async function reloadContent() {
    const data = await fetch('/api/content', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
    profile = data.profile || {};
    topics = data.topics || [];
    cats = data.categories || [];
    items = data.items || [];
    sessions = data.sessions || [];
    renderAll();
    refreshOpen();
  }
  // After login/logout, re-render whatever course or template is open so access updates immediately.
  function refreshOpen() {
    if (!$('#courseModal').classList.contains('hidden') && current.cat) {
      const tab = ($('#cTabs .on') || {}).dataset ? $('#cTabs .on').dataset.ctab : 'overview';
      const lesson = current.lessons[current.idx];
      if (!cats.some((c) => c.slug === current.cat.slug)) return closeModal($('#courseModal'));
      openCourse(current.cat.slug, tab === 'lessons' && lesson ? lesson.id : undefined);
      if (tab !== 'lessons') setCTab(tab);
    }
    const tm = location.hash.match(/^#template\/(\d+)$/);
    if (tm && !$('#tplModal').classList.contains('hidden')) openTemplate(tm[1]);
  }
  setInterval(() => { renderClocks(); renderHeroNext(); }, 30 * 1000);
  setInterval(renderSchedule, 60 * 1000);

  $('#year').textContent = new Date().getFullYear();
  applyLang();
  Promise.all([
    fetch('/api/me', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
  ]).then(async ([m]) => {
    me = m;
    if (me) { (me.progress || []).forEach((id) => watched.add(id)); store.set('watched', [...watched]); }
    await reloadContent();
    route();
  });
})();
