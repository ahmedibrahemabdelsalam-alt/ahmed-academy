(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const STATUS = { new: 'جديد', contacted: 'اتواصلت', done: 'خلص' };
  const ytId = (u) => (String(u || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/) || [])[1] || null;
  const TZ_LIST = [
    ['Africa/Cairo', 'مصر', 'Egypt', '🇪🇬'], ['Asia/Riyadh', 'السعودية', 'Saudi Arabia', '🇸🇦'], ['Asia/Dubai', 'الإمارات', 'UAE', '🇦🇪'],
    ['Asia/Kuwait', 'الكويت', 'Kuwait', '🇰🇼'], ['Asia/Qatar', 'قطر', 'Qatar', '🇶🇦'], ['Asia/Bahrain', 'البحرين', 'Bahrain', '🇧🇭'],
    ['Asia/Muscat', 'عُمان', 'Oman', '🇴🇲'], ['Asia/Amman', 'الأردن', 'Jordan', '🇯🇴'], ['Asia/Baghdad', 'العراق', 'Iraq', '🇮🇶'],
    ['Asia/Beirut', 'لبنان', 'Lebanon', '🇱🇧'], ['Africa/Khartoum', 'السودان', 'Sudan', '🇸🇩'], ['Africa/Tripoli', 'ليبيا', 'Libya', '🇱🇾'],
    ['Africa/Tunis', 'تونس', 'Tunisia', '🇹🇳'], ['Africa/Algiers', 'الجزائر', 'Algeria', '🇩🇿'], ['Africa/Casablanca', 'المغرب', 'Morocco', '🇲🇦'],
    ['Europe/London', 'بريطانيا', 'UK', '🇬🇧'], ['Europe/Berlin', 'ألمانيا', 'Germany', '🇩🇪'], ['America/New_York', 'أمريكا (نيويورك)', 'US (New York)', '🇺🇸'],
  ];
  const DEFAULT_ZONES = [{ tz: 'Africa/Cairo', ar: 'مصر', en: 'Egypt', flag: '🇪🇬' }, { tz: 'Asia/Riyadh', ar: 'السعودية', en: 'Saudi Arabia', flag: '🇸🇦' }];

  let pwd = '';
  try { pwd = sessionStorage.getItem('adminPwd') || ''; } catch {}
  let D = { topics: [], categories: [], items: [], requests: [], students: [], enrollments: [], sessions: [], progress: [], profile: {}, modules: [], quizzes: [], reviews: [], orders: [], certificates: [], attempts: [], projects: [] };
  const CURRENCIES = [['EGP', 'جنيه مصري'], ['SAR', 'ريال سعودي'], ['USD', 'دولار'], ['AED', 'درهم إماراتي'], ['KWD', 'دينار كويتي'], ['QAR', 'ريال قطري'], ['EUR', 'يورو']];
  const money = (a, c) => `${Number(a || 0).toLocaleString('en', { maximumFractionDigits: 2 })} ${c || ''}`;
  let section = 'video';

  async function api(path, opts = {}) {
    const headers = { 'x-admin-password': pwd };
    let body = opts.body;
    if (opts.json) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(opts.json); }
    const r = await fetch('/api/admin' + path, { method: opts.method || 'GET', body, headers });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401) { logout(); throw new Error('الباسورد غلط'); }
    if (!r.ok) throw new Error(data.error || data.reason || 'خطأ ' + r.status);
    return data;
  }
  const setMsg = (el, text, ok) => { el.textContent = text; el.className = 'form-msg ' + (ok ? 'ok' : 'err'); };
  const cat = (id) => D.categories.find((x) => x.id === id);
  const catName = (id) => { const c = cat(id); return c ? `${c.icon || ''} ${c.name_ar}` : '—'; };

  // ---------- topic tree helpers ----------
  const topic = (id) => D.topics.find((t) => t.id === id);
  const childTopics = (pid) => D.topics.filter((t) => (t.parent_id || null) === (pid || null))
    .sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
  function topicPath(id) {
    const out = [], seen = new Set();
    let t = topic(id);
    while (t && !seen.has(t.id)) { seen.add(t.id); out.unshift(t.name_ar); t = topic(t.parent_id); }
    return out.join(' › ');
  }
  function topicDescendants(id) {
    const out = new Set([id]);
    let grew = true;
    while (grew) { grew = false; D.topics.forEach((t) => { if (out.has(t.parent_id) && !out.has(t.id)) { out.add(t.id); grew = true; } }); }
    return out;
  }
  // indented <option>s for every topic, skipping `exclude` and everything under it
  function topicOptions(exclude) {
    const banned = exclude ? topicDescendants(exclude) : new Set();
    const out = [];
    const walk = (pid, depth) => childTopics(pid).forEach((t) => {
      if (banned.has(t.id)) return;
      out.push(`<option value="${t.id}">${'\u00a0\u00a0\u00a0'.repeat(depth)}${depth ? '└ ' : ''}${esc(t.icon || '📁')} ${esc(t.name_ar)}</option>`);
      walk(t.id, depth + 1);
    });
    walk(null, 0);
    return out.join('');
  }
  // course <option>s grouped under their topic path
  function courseOptions() {
    const groups = new Map();
    D.categories.forEach((c) => {
      const key = c.topic_id && topic(c.topic_id) ? topicPath(c.topic_id) : 'بدون تصنيف';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(`<option value="${c.id}">${esc(c.icon)} ${esc(c.name_ar)}</option>`);
    });
    return [...groups.entries()].sort((a, b) => (a[0] === 'بدون تصنيف') - (b[0] === 'بدون تصنيف') || a[0].localeCompare(b[0], 'ar'))
      .map(([k, v]) => `<optgroup label="${esc(k)}">${v.join('')}</optgroup>`).join('');
  }
  const zones = () => (D.profile.timezones && D.profile.timezones.length ? D.profile.timezones : DEFAULT_ZONES);
  const fmtIn = (iso, tz, o = {}) => new Date(iso).toLocaleString('ar-EG-u-nu-latn', { timeZone: tz, ...o });
  const fmtShort = (iso) => (iso ? new Date(iso).toLocaleString('ar-EG-u-nu-latn', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Africa/Cairo' }) : '—');

  // time-zone math without libraries
  function tzOffset(ts, tz) {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(ts));
    const g = (t) => +p.find((x) => x.type === t).value;
    return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'), g('second')) - ts;
  }
  function zonedToUtc(date, time, tz) {
    const [y, m, d] = date.split('-').map(Number);
    const [hh, mm] = time.split(':').map(Number);
    const guess = Date.UTC(y, m - 1, d, hh, mm);
    let utc = guess - tzOffset(guess, tz);
    const o2 = tzOffset(utc, tz);
    utc = guess - o2;
    return new Date(utc);
  }
  function utcToZoned(iso, tz) {
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(iso));
    const g = (t) => p.find((x) => x.type === t).value;
    return { date: `${g('year')}-${g('month')}-${g('day')}`, time: `${g('hour') === '24' ? '00' : g('hour')}:${g('minute')}` };
  }
  const whenHtml = (iso) => zones().map((z) => `<div><b>${esc(z.flag || '')} ${esc(z.ar)}:</b> ${esc(fmtIn(iso, z.tz, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }))}</div>`).join('');

  // ---------- auth ----------
  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    pwd = e.target.password.value;
    try {
      await api('/login', { method: 'POST' });
      try { sessionStorage.setItem('adminPwd', pwd); } catch {}
      start();
    } catch (err) { setMsg($('#loginMsg'), err.message); }
  });
  function logout() {
    pwd = '';
    try { sessionStorage.removeItem('adminPwd'); } catch {}
    $('#app').classList.add('hidden');
    $('#loginBox').classList.remove('hidden');
  }
  $('#logout').addEventListener('click', logout);

  async function start() {
    $('#loginBox').classList.add('hidden');
    $('#app').classList.remove('hidden');
    fetch('/api/health').then((r) => r.json()).then((s) => {
      const pill = (ok, l) => `<span class="tag ${ok ? 'ok' : 'new'}">${ok ? '✓' : '✗'} ${l}</span>`;
      $('#status').innerHTML = pill(s.supabase, 'Supabase') + pill(s.whatsapp, 'WhatsApp') + pill(s.telegram, 'Telegram') + pill(s.email, 'Email') + pill(s.chatbot, 'Chatbot');
    }).catch(() => {});
    await reload();
    resetSesForm();
    resetStForm();
    resetModForm();
    loadStats();
  }
  async function reload() {
    D = await api('/data');
    ['topics', 'categories', 'items', 'requests', 'students', 'enrollments', 'sessions', 'progress', 'modules', 'quizzes', 'reviews', 'orders', 'certificates', 'attempts', 'projects'].forEach((k) => { if (!Array.isArray(D[k])) D[k] = []; });
    D.profile = D.profile || {};
    $('#upgradeWarn').classList.toggle('hidden', D.upgraded !== false);
    renderAll();
  }
  function renderAll() {
    renderDash(); renderTopics(); renderCats(); fillSelects(); renderItems(); renderSessions(); renderStudents(); renderRequests(); fillSettings();
    renderLearn(); renderOrders(); renderReviews(); renderProjects();
  }

  // ---------- tabs ----------
  function goTab(tab) {
    $$('#tabs .chip').forEach((c) => c.classList.toggle('active', c.dataset.tab === tab));
    const pane = tab === 'video' || tab === 'template' ? 'items' : tab;
    $$('[data-pane]').forEach((p) => p.classList.toggle('hidden', p.dataset.pane !== pane));
    if (pane === 'items') { section = tab; resetItemForm(); renderItems(); }
    if (tab === 'dash') loadStats();
    window.scrollTo({ top: 0 });
  }
  $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) goTab(b.dataset.tab); });

  // ---------- dashboard ----------
  function activeEnrollments(cid) {
    return D.enrollments.filter((e) => e.category_id === cid && (!e.expires_at || new Date(e.expires_at) > Date.now()));
  }
  function renderDash() {
    const newReq = D.requests.filter((r) => r.status === 'new').length;
    const views = D.items.reduce((s, i) => s + (i.views || 0), 0);
    const upcoming = D.sessions.filter((s) => new Date(s.starts_at) > Date.now()).length;
    const activeSt = D.students.filter((s) => s.active).length;
    $('#kpis').innerHTML = [
      [D.categories.length, 'كورس'], [D.items.filter((i) => i.section === 'video').length, 'درس'],
      [D.items.filter((i) => i.section === 'template').length, 'تمبلت'], [activeSt, 'طالب'],
      [upcoming, 'محاضرة قادمة'], [views, 'مشاهدة'], [newReq, 'طلب جديد'],
      [D.orders.filter((o) => o.status === 'pending').length, 'دفع محتاج مراجعة'], [D.certificates.length, 'شهادة'],
    ].map(([n, l]) => `<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join('');
    $('#newCount').textContent = newReq ? `(${newReq})` : '';
    $('#byCourse').innerHTML = '<tr><th>الكورس</th><th>مشتركين</th><th>طلبات</th></tr>' + D.categories.map((c) =>
      `<tr><td><span class="swatch" style="background:${esc(c.color)}"></span> ${esc(c.icon)} ${esc(c.name_ar)} ${c.is_free ? '<span class="tag ok">مجاني</span>' : ''}</td><td><b>${activeEnrollments(c.id).length}</b></td><td>${D.requests.filter((r) => r.category_id === c.id).length}</td></tr>`).join('');
    const top = [...D.items].sort((a, b) => b.views - a.views).slice(0, 8);
    $('#topViewed').innerHTML = top.length
      ? top.map((i) => `<tr><td>${i.section === 'video' ? '🎬' : '🧩'} ${esc(i.title_ar || i.title_en)}</td><td class="muted">${esc(catName(i.category_id))}</td><td><b>${i.views}</b></td></tr>`).join('')
      : '<tr><td class="muted">لسه مفيش محتوى.</td></tr>';
  }

  // ---------- emoji picker ----------
  const EMOJI_SETS = [
    ['تعليم', ['📘', '📚', '🎓', '📖', '✏️', '📝', '🧠', '💡', '🏫', '🗂️', '🔍', '🎯']],
    ['بيانات وبرامج', ['📊', '📈', '📉', '🧮', '💻', '🖥️', '⌨️', '🗄️', '🔢', '🤖', '⚙️', '🔗', '📗', '🟩', '🟨', '📶']],
    ['محاسبة ومالية', ['🧾', '💰', '💵', '🏦', '💳', '📒', '📑', '⚖️', '🪙', '💹', '🧑‍💼', '📐']],
    ['إدارة وموارد بشرية', ['🏢', '💼', '👥', '🤝', '📋', '📌', '🗓️', '⏱️', '🚀', '🏆', '🧑‍🏫', '🪪']],
    ['لغات وتواصل', ['🗣️', '🌍', '🔤', '💬', '✍️', '🎙️', '🇬🇧', '🇺🇸', '🇫🇷', '🇩🇪', '🇸🇦', '🇪🇬']],
    ['مستويات وترتيب', ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '🔰', '⭐', '🥇', '🥈', '🥉', '🎖️']],
    ['تانية', ['📁', '📂', '🎬', '🧩', '🔥', '✅', '🌟', '❤️', '🛠️', '🧪', '🎨', '📷']],
  ];
  // keep the popup inside the screen whatever column the field is in
  function placePanel(panel) {
    if (panel.classList.contains('hidden')) return;
    panel.style.left = ''; panel.style.right = '';
    const r = panel.getBoundingClientRect();
    if (r.left < 8) { panel.style.left = '0'; panel.style.right = 'auto'; }
    else if (r.right > innerWidth - 8) { panel.style.right = '0'; panel.style.left = 'auto'; }
  }
  function attachEmojiPicker(input) {
    if (!input || input.dataset.picker) return;
    input.dataset.picker = '1';
    const label = input.closest('label');
    label.style.position = 'relative';
    const wrap = document.createElement('div');
    wrap.className = 'emoji-field';
    input.parentNode.insertBefore(wrap, input);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'emoji-btn';
    wrap.append(btn, input);
    input.classList.add('emoji-input');
    input.placeholder = 'أو اكتب إيموجي';
    const panel = document.createElement('div');
    panel.className = 'emoji-panel hidden';
    panel.innerHTML = EMOJI_SETS.map(([name, list]) => `<div class="eg"><small>${name}</small><div>${list.map((e) => `<button type="button" data-e="${e}">${e}</button>`).join('')}</div></div>`).join('');
    label.appendChild(panel);
    const sync = () => { btn.textContent = (input.value.trim() || input.dataset.def || '📁') + ' ▾'; $$('[data-e]', panel).forEach((b) => b.classList.toggle('on', b.dataset.e === input.value.trim())); };
    input.dataset.def = input.getAttribute('data-default') || '📁';
    btn.addEventListener('click', (e) => { e.preventDefault(); $$('.emoji-panel').forEach((p) => p !== panel && p.classList.add('hidden')); panel.classList.toggle('hidden'); sync(); placePanel(panel); });
    panel.addEventListener('click', (e) => {
      const b = e.target.closest('[data-e]');
      if (!b) return;
      e.preventDefault();
      input.value = b.dataset.e;
      panel.classList.add('hidden');
      sync();
    });
    input.addEventListener('input', sync);
    input.form && input.form.addEventListener('reset', () => setTimeout(sync, 0));
    input._syncEmoji = sync;
    sync();
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.emoji-panel') && !e.target.closest('.emoji-btn')) $$('.emoji-panel').forEach((p) => p.classList.add('hidden'));
  });
  // keep the button in step when code fills the form (edit buttons)
  const syncAllEmoji = () => $$('.emoji-input').forEach((i) => i._syncEmoji && i._syncEmoji());
  document.addEventListener('click', () => setTimeout(syncAllEmoji, 0), true);
  attachEmojiPicker($('#tpForm [name=icon]'));
  attachEmojiPicker($('#catForm [name=icon]'));

  // ---------- topics (tree) ----------
  const openNodes = new Set();
  let treeInit = false;
  function renderTopics() {
    const ps = $('#tpParent');
    const keep = ps.value;
    const editing = Number($('#tpForm').id.value) || null;
    let opts = '';
    try { opts = topicOptions(editing); } catch (err) { console.error(err); }
    ps.innerHTML = '<option value="">⭐ تصنيف رئيسي (مش تحت حاجة)</option>' + opts;
    ps.value = keep;
    if (!treeInit) { D.topics.forEach((t) => openNodes.add(t.id)); treeInit = true; }
    const courseCount = (tid) => { const ids = topicDescendants(tid); return D.categories.filter((c) => ids.has(c.topic_id)).length; };
    const courseLi = (c) => `<li><div class="tnode tcourse ${c.published ? '' : 'off'}"><span class="ttoggle leaf"></span>
        <span class="tname">${esc(c.icon)} ${esc(c.name_ar)} <small>${c.is_free ? '🎁 مجاني' : '🔒 بالاشتراك'} · ${D.items.filter((i) => i.section === 'video' && i.category_id === c.id).length} درس</small></span>
        <span class="actions"><button class="btn ghost" type="button" data-tc-edit="${c.id}">تعديل الكورس</button></span></div></li>`;
    const walk = (pid) => {
      const kids = childTopics(pid);
      const courses = pid ? D.categories.filter((c) => c.topic_id === pid).sort((a, b) => a.sort_order - b.sort_order) : [];
      if (!kids.length && !courses.length) return '';
      return '<ul>' + kids.map((t) => {
        const inner = walk(t.id);
        return `<li class="${openNodes.has(t.id) ? '' : 'closed'}" data-node="${t.id}">
          <div class="tnode topic ${t.published ? '' : 'off'}">
            <button type="button" class="ttoggle ${inner ? '' : 'leaf'}" data-toggle="${t.id}">${openNodes.has(t.id) ? '▼' : '◀'}</button>
            <span class="tname">${esc(t.icon || '📁')} ${esc(t.name_ar)}${t.name_en ? ` <small dir="ltr">${esc(t.name_en)}</small>` : ''} <small>${courseCount(t.id)} كورس</small>${t.published ? '' : ' <span class="tag">مخفي</span>'}</span>
            <span class="actions">
              <button class="btn ghost" type="button" data-t-sub="${t.id}">➕ تصنيف فرعي</button>
              <button class="btn ghost" type="button" data-t-course="${t.id}">➕ كورس هنا</button>
              <button class="btn ghost" type="button" data-t-edit="${t.id}">تعديل</button>
              <button class="btn danger" type="button" data-t-del="${t.id}">حذف</button>
            </span>
          </div>${inner}</li>`;
      }).join('') + courses.map(courseLi).join('') + '</ul>';
    };
    const loose = D.categories.filter((c) => !c.topic_id || !topic(c.topic_id));
    $('#tpTree').innerHTML = (walk(null) || '<p class="muted">لسه مفيش تصنيفات — ابدأ بتصنيف رئيسي من فوق.</p>') +
      (loose.length ? `<h4 style="margin:18px 0 6px">📦 كورسات من غير تصنيف</h4><ul style="list-style:none;padding:0">${loose.map(courseLi).join('')}</ul>` : '');
  }
  function resetTpForm() {
    const f = $('#tpForm');
    f.reset(); f.id.value = ''; f.published.checked = true;
    $('#tpFormTitle').textContent = '➕ تصنيف جديد';
    $('#tpCancel').classList.add('hidden');
    renderTopics();
  }
  $('#tpCancel').addEventListener('click', resetTpForm);
  $('#tpExpand').addEventListener('click', () => { D.topics.forEach((t) => openNodes.add(t.id)); renderTopics(); });
  $('#tpCollapse').addEventListener('click', () => { openNodes.clear(); renderTopics(); });
  $('#tpTree').addEventListener('click', async (e) => {
    const g = (k) => { const b = e.target.closest(`[data-${k}]`); return b ? Number(b.getAttribute(`data-${k}`)) : null; };
    const tog = g('toggle'), sub = g('t-sub'), addC = g('t-course'), ed = g('t-edit'), del = g('t-del'), ce = g('tc-edit');
    if (tog) { openNodes.has(tog) ? openNodes.delete(tog) : openNodes.add(tog); renderTopics(); }
    if (sub) {
      resetTpForm();
      $('#tpForm').parent_id.value = sub;
      $('#tpFormTitle').textContent = '➕ تصنيف فرعي تحت: ' + topicPath(sub);
      $('#tpForm').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#tpForm').name_ar.focus(), 300);
    }
    if (addC) {
      goTab('courses');
      resetCatForm();
      $('#catForm').topic_id.value = addC;
      $('#catFormTitle').textContent = '➕ كورس جديد في: ' + topicPath(addC);
      setTimeout(() => $('#catForm').name_ar.focus(), 300);
    }
    if (ce) { goTab('courses'); $(`#catBody [data-cedit="${ce}"]`).click(); }
    if (ed) {
      const t = topic(ed);
      const f = $('#tpForm');
      f.id.value = t.id;
      renderTopics(); // rebuild parent list without itself / its children
      ['name_ar', 'name_en', 'desc_ar', 'desc_en', 'icon', 'sort_order'].forEach((k) => (f[k].value = t[k] ?? ''));
      f.parent_id.value = t.parent_id || '';
      f.published.checked = !!t.published;
      $('#tpFormTitle').textContent = '✏️ تعديل: ' + topicPath(t.id);
      $('#tpCancel').classList.remove('hidden');
      f.scrollIntoView({ behavior: 'smooth' });
    }
    if (del) {
      const t = topic(del);
      const up = t.parent_id ? topicPath(t.parent_id) : 'أول مستوى';
      if (!confirm(`حذف تصنيف "${t.name_ar}"؟\nالتصنيفات الفرعية والكورسات اللي جواه مش هتتمسح — هتطلع مستوى لفوق (${up}).`)) return;
      try { await api('/topics/' + t.id, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });
  $('#tpForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const body = {
      name_ar: f.name_ar.value, name_en: f.name_en.value, desc_ar: f.desc_ar.value, desc_en: f.desc_en.value,
      icon: f.icon.value, sort_order: f.sort_order.value, parent_id: f.parent_id.value || null, published: f.published.checked,
    };
    const id = f.id.value;
    try {
      const saved = await api(id ? '/topics/' + id : '/topics', { method: id ? 'PUT' : 'POST', json: body });
      if (saved.parent_id) openNodes.add(saved.parent_id);
      openNodes.add(saved.id);
      f.id.value = '';
      await reload();
      resetTpForm();
      setMsg($('#tpMsg'), 'اتحفظ ✅', true);
    } catch (err) { setMsg($('#tpMsg'), err.message); }
  });

  // ---------- courses ----------
  function renderCats() {
    const sel = $('#catTopic');
    const keepT = sel.value;
    sel.innerHTML = '<option value="">— بدون تصنيف —</option>' + topicOptions();
    sel.value = keepT;
    $('#catBody').innerHTML = D.categories.map((c) => {
      const v = D.items.filter((i) => i.section === 'video' && i.category_id === c.id).length;
      return `<tr>
        <td><span class="mini" style="background:${esc(c.color)};font-size:22px">${c.cover_url ? `<img class="mini" src="${esc(c.cover_url)}">` : esc(c.icon)}</span></td>
        <td><strong>${esc(c.name_ar)}</strong><div class="hint">🌳 ${esc(topicPath(c.topic_id) || 'بدون تصنيف')} · /${esc(c.slug)}</div></td>
        <td>${c.is_free ? '<span class="tag ok">🎁 مجاني</span>' : '<span class="tag gold">🔒 بالاشتراك</span>'}${c.visibility === 'members' ? '<span class="tag">👥 مخفي</span>' : ''}</td>
        <td>${v}</td><td>${activeEnrollments(c.id).length}</td><td>${(Array.isArray(c.prices) && c.prices.length ? c.prices.map((p) => esc(money(p.amount, p.currency))).join('<br>') : esc(c.price || '—'))}</td>
        <td><span class="tag ${c.published ? 'ok' : ''}">${c.published ? 'منشور' : 'مخفي'}</span></td>
        <td><div class="actions"><button class="btn ghost sm" data-cedit="${c.id}">تعديل</button><button class="btn sm danger" data-cdel="${c.id}">حذف</button></div></td></tr>`;
    }).join('') || '<tr><td colspan="8" class="muted">مفيش كورسات.</td></tr>';
  }
  function resetCatForm() {
    const f = $('#catForm');
    f.reset(); f.id.value = ''; f.color.value = '#107c41'; f.published.checked = true; f.is_free.checked = false; f.visibility.value = 'public';
    f.cert_enabled.checked = true;
    renderPriceRows([]);
    $('#catFormTitle').textContent = '➕ كورس جديد';
    $('#catCancel').classList.add('hidden');
    $('#curCover').innerHTML = '';
  }
  $('#catCancel').addEventListener('click', resetCatForm);
  $('#goTopics').addEventListener('click', (e) => { e.preventDefault(); goTab('topics'); });
  $('#catBody').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-cedit]');
    const del = e.target.closest('[data-cdel]');
    if (ed) {
      const c = D.categories.find((x) => String(x.id) === ed.dataset.cedit);
      const f = $('#catForm');
      ['id', 'name_ar', 'name_en', 'desc_ar', 'desc_en', 'outcomes_ar', 'outcomes_en', 'icon', 'price', 'sort_order', 'level_ar', 'level_en', 'slug', 'visibility', 'intro_link', 'access_days'].forEach((k) => (f[k].value = c[k] ?? ''));
      f.cert_enabled.checked = c.cert_enabled !== false;
      renderPriceRows(Array.isArray(c.prices) ? c.prices : []);
      f.color.value = c.color || '#107c41';
      f.topic_id.value = c.topic_id || '';
      f.published.checked = !!c.published;
      f.is_free.checked = !!c.is_free;
      $('#catFormTitle').textContent = '✏️ تعديل: ' + c.name_ar;
      $('#catCancel').classList.remove('hidden');
      $('#curCover').innerHTML = c.cover_url ? `الغلاف الحالي: <a href="${esc(c.cover_url)}" target="_blank">فتح</a> · <label class="check" style="display:inline-flex"><input type="checkbox" id="rmCover"> امسحه</label>` : '';
      f.scrollIntoView({ behavior: 'smooth' });
    }
    if (del) {
      const c = D.categories.find((x) => String(x.id) === del.dataset.cdel);
      if (!confirm(`حذف "${c.name_ar}"؟\nاشتراكات الطلاب فيه ومواعيده هتتمسح. الدروس والتمبلتات هتفضل بس من غير كورس.`)) return;
      try { await api('/categories/' + c.id, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });
  $('#catForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const fd = new FormData(f);
    fd.set('published', f.published.checked ? 'true' : 'false');
    fd.set('is_free', f.is_free.checked ? 'true' : 'false');
    fd.set('cert_enabled', f.cert_enabled.checked ? 'true' : 'false');
    fd.set('prices', JSON.stringify(collectPrices()));
    if (!f.cover.files.length) fd.delete('cover');
    if ($('#rmCover') && $('#rmCover').checked) fd.set('remove_cover', 'true');
    if (!f.slug.value.trim()) fd.set('slug', (f.name_en.value || '').toLowerCase());
    const id = f.id.value; fd.delete('id');
    try {
      await api(id ? '/categories/' + id : '/categories', { method: id ? 'PUT' : 'POST', body: fd });
      setMsg($('#catMsg'), 'اتحفظ ✅', true);
      resetCatForm();
      await reload();
    } catch (err) { setMsg($('#catMsg'), err.message); }
  });

  // ---------- lessons & templates ----------
  function fillSelects() {
    const opts = courseOptions();
    const keep = (sel, extra) => { const el = $(sel); const v = el.value; el.innerHTML = extra[0] + opts + (extra[1] || ''); el.value = v; if (el.selectedIndex < 0) el.selectedIndex = 0; };
    keep('#catSelect', ['', '<option value="">— بدون كورس —</option>']);
    keep('#listCat', ['<option value="">كل الكورسات</option>']);
    keep('#sesCat', ['', '<option value="">— محاضرة عامة —</option>']);
    keep('#stCatF', ['<option value="">كل الكورسات</option>']);
    const tzSel = $('#sesTz');
    const v = tzSel.value;
    const zs = zones();
    tzSel.innerHTML = zs.map((z) => `<option value="${esc(z.tz)}">${esc(z.flag || '')} ${esc(z.ar)}</option>`).join('') +
      TZ_LIST.filter((z) => !zs.some((x) => x.tz === z[0])).map((z) => `<option value="${z[0]}">${z[3]} ${z[1]}</option>`).join('');
    tzSel.value = v || zs[0].tz;
  }
  function applySectionUI() {
    const v = section === 'video';
    $('#itemForm').section.value = section;
    $$('.only-video').forEach((el) => el.classList.toggle('hidden', !v));
    $('#linkLabel').textContent = v ? 'لينك الفيديو (يوتيوب / جوجل درايف)' : 'لينك (اختياري — فيديو شرح للتمبلت أو لينك درايف)';
    $('#linkHint').textContent = v ? 'ارفع الفيديو على يوتيوب كـ Unlisted وحط اللينك. للدروس المقفولة اللينك مابيتبعتش غير للمشتركين.' : 'لو لينك يوتيوب هيظهر كفيديو معاينة لما يكون متاح.';
    $('#fileLabel').textContent = v ? 'ملف الدرس (فيديو mp4 أو مرفق PDF / Excel)' : 'ملف التمبلت (Excel / Power BI / PDF)';
    $('#freeLabel').textContent = v ? '🎁 معاينة مجانية (يتشاف حتى لو الكورس مقفول)' : '🎁 تحميل مجاني للكل';
    $('#freeHint').textContent = v
      ? 'لو الكورس مجاني: كل دروسه مفتوحة أوتوماتيك. لو بالاشتراك: الدروس مقفولة للمشتركين بس، ما عدا اللي عليها العلامة دي.'
      : 'من غير العلامة: التمبلت بيتفتح للمشتركين في الكورس بتاعه (أو لو الكورس مجاني)، والباقي بيشوفوا المعاينة ويطلبوه.';
  }
  function resetItemForm() {
    const f = $('#itemForm');
    f.reset(); f.id.value = ''; f.is_free.checked = false; f.published.checked = true;
    if ($('#listCat').value) f.category_id.value = $('#listCat').value;
    $('#formTitle').textContent = section === 'video' ? '➕ درس جديد' : '➕ تمبلت جديد';
    $('#cancelEdit').classList.add('hidden');
    $('#curFile').innerHTML = ''; $('#curThumb').innerHTML = '';
    applySectionUI();
    fillModSelect();
  }
  $('#cancelEdit').addEventListener('click', resetItemForm);
  $('#listCat').addEventListener('change', () => { renderItems(); if (!$('#itemForm').id.value && $('#listCat').value) $('#catSelect').value = $('#listCat').value; });
  $('#listQ').addEventListener('input', renderItems);

  function accessTag(i) {
    const c = cat(i.category_id);
    if (i.is_free) return '<span class="tag ok">🎁 مجاني</span>';
    if (c && c.is_free) return '<span class="tag ok">مجاني (الكورس)</span>';
    return '<span class="tag gold">🔒 للمشتركين</span>';
  }
  function renderItems() {
    const c = $('#listCat').value;
    const q = $('#listQ').value.trim().toLowerCase();
    const list = D.items.filter((i) => i.section === section && (!c || String(i.category_id) === c) && (!q || [i.title_ar, i.title_en].join(' ').toLowerCase().includes(q)));
    $('#itemsBody').innerHTML = list.map((i) => {
      const th = i.thumb_url || (ytId(i.link) ? `https://i.ytimg.com/vi/${ytId(i.link)}/default.jpg` : '');
      return `<tr>
        <td>${th ? `<img class="mini" src="${esc(th)}" alt="">` : `<span class="mini">${section === 'video' ? '🎬' : '🧩'}</span>`}</td>
        <td><strong>${esc(i.title_ar || i.title_en)}</strong><div class="hint">#${i.sort_order} ${i.duration ? '· ' + esc(i.duration) : ''} ${i.file_name ? '· 📎 ' + esc(i.file_name) : ''} ${i.price ? '· ' + esc(i.price) : ''}</div></td>
        <td>${esc(catName(i.category_id))}${i.module_id && D.modules.find((m) => m.id === i.module_id) ? `<div class="hint">📂 ${esc(D.modules.find((m) => m.id === i.module_id).title_ar)}</div>` : ''}</td><td>${accessTag(i)}</td><td>${i.views}</td>
        <td><span class="tag ${i.published ? 'ok' : ''}">${i.published ? 'منشور' : 'مخفي'}</span></td>
        <td><div class="actions"><button class="btn ghost sm" data-edit="${i.id}">تعديل</button><button class="btn sm danger" data-del="${i.id}">حذف</button></div></td></tr>`;
    }).join('') || `<tr><td colspan="7" class="muted">مفيش ${section === 'video' ? 'دروس' : 'تمبلتات'} هنا لسه.</td></tr>`;
  }
  $('#itemsBody').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-edit]');
    const del = e.target.closest('[data-del]');
    if (ed) {
      const it = D.items.find((x) => String(x.id) === ed.dataset.edit);
      const f = $('#itemForm');
      ['id', 'title_ar', 'title_en', 'desc_ar', 'desc_en', 'link', 'price', 'duration', 'sort_order'].forEach((k) => (f[k].value = it[k] ?? ''));
      f.category_id.value = it.category_id ?? '';
      fillModSelect(it.module_id);
      f.is_free.checked = !!it.is_free;
      f.published.checked = !!it.published;
      $('#formTitle').textContent = '✏️ تعديل: ' + (it.title_ar || it.title_en);
      $('#cancelEdit').classList.remove('hidden');
      $('#curFile').innerHTML = it.file_path ? `الحالي: 📎 ${esc(it.file_name || 'ملف')} · <label class="check" style="display:inline-flex"><input type="checkbox" id="rmFile"> امسحه</label>` : '';
      $('#curThumb').innerHTML = it.thumb_url ? `الحالي: <a href="${esc(it.thumb_url)}" target="_blank">فتح</a> · <label class="check" style="display:inline-flex"><input type="checkbox" id="rmThumb"> امسحه</label>` : '';
      f.scrollIntoView({ behavior: 'smooth' });
    }
    if (del) {
      if (!confirm('متأكد؟ الملفات المرفوعة هتتمسح ومش هينفع ترجعها.')) return;
      try { await api('/items/' + del.dataset.del, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });
  $('#itemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = $('#itemMsg');
    if (!f.title_ar.value.trim() && !f.title_en.value.trim()) return setMsg(msg, 'اكتب عنوان على الأقل.');
    const fd = new FormData(f);
    fd.set('is_free', f.is_free.checked ? 'true' : 'false');
    fd.set('published', f.published.checked ? 'true' : 'false');
    if (!f.file.files.length) fd.delete('file');
    if (!f.thumb.files.length) fd.delete('thumb');
    if ($('#rmFile') && $('#rmFile').checked) fd.set('remove_file', 'true');
    if ($('#rmThumb') && $('#rmThumb').checked) fd.set('remove_thumb', 'true');
    const id = f.id.value; fd.delete('id');
    const btn = $('#saveBtn');
    btn.disabled = true;
    setMsg(msg, 'جاري الحفظ والرفع…', true);
    try {
      await api(id ? '/items/' + id : '/items', { method: id ? 'PUT' : 'POST', body: fd });
      const keepCat = f.category_id.value;
      await reload();
      resetItemForm();
      f.category_id.value = keepCat;
      setMsg(msg, 'اتحفظ ✅', true);
    } catch (err) { setMsg(msg, err.message); }
    finally { btn.disabled = false; }
  });

  // ---------- sessions ----------
  function resetSesForm() {
    const f = $('#sesForm');
    f.reset(); f.id.value = ''; f.published.checked = true; f.duration_min.value = 60;
    f.tz.value = zones()[0].tz;
    $('#sesFormTitle').textContent = '➕ محاضرة / موعد جديد';
    $('#sesCancel').classList.add('hidden');
    $('#sesPreview').innerHTML = '';
  }
  function sesPreview() {
    const f = $('#sesForm');
    if (!f.date.value || !f.time.value) return ($('#sesPreview').innerHTML = '');
    const iso = zonedToUtc(f.date.value, f.time.value, f.tz.value).toISOString();
    $('#sesPreview').innerHTML = '👀 هيظهر كده: ' + zones().map((z) => `<b>${esc(z.flag || '')} ${esc(z.ar)}</b> ${esc(fmtIn(iso, z.tz, { weekday: 'long', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }))}`).join(' · ');
  }
  ['date', 'time', 'tz'].forEach((n) => $('#sesForm')[n].addEventListener('input', sesPreview));
  $('#sesCancel').addEventListener('click', resetSesForm);
  function renderSessions() {
    const now = Date.now();
    const list = [...D.sessions].sort((a, b) => {
      const fa = new Date(a.starts_at) >= now, fb = new Date(b.starts_at) >= now;
      if (fa !== fb) return fa ? -1 : 1;
      return fa ? new Date(a.starts_at) - new Date(b.starts_at) : new Date(b.starts_at) - new Date(a.starts_at);
    });
    $('#sesBody').innerHTML = list.map((s) => `<tr class="${new Date(s.starts_at).getTime() + s.duration_min * 6e4 < now ? 'past' : ''}">
      <td class="when">${whenHtml(s.starts_at)}</td>
      <td>${esc(catName(s.category_id))}</td>
      <td><strong>${esc(s.title_ar || s.title_en || '')}</strong>${s.published ? '' : ' <span class="tag">مخفي</span>'}</td>
      <td>${s.duration_min} د</td>
      <td>${s.link ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">🔗</a>` : '—'}</td>
      <td><div class="actions"><button class="btn ghost sm" data-sedit="${s.id}">تعديل</button><button class="btn ghost sm" data-sdup="${s.id}">تكرار +أسبوع</button><button class="btn sm danger" data-sdel="${s.id}">حذف</button></div></td>
    </tr>`).join('') || '<tr><td colspan="6" class="muted">مفيش مواعيد.</td></tr>';
  }
  function fillSes(s, shiftDays = 0) {
    const f = $('#sesForm');
    const tz = f.tz.value || zones()[0].tz;
    const iso = new Date(new Date(s.starts_at).getTime() + shiftDays * 864e5).toISOString();
    const z = utcToZoned(iso, tz);
    f.date.value = z.date; f.time.value = z.time;
    ['category_id', 'title_ar', 'title_en', 'duration_min', 'link', 'notes_ar', 'notes_en'].forEach((k) => (f[k].value = s[k] ?? ''));
    f.published.checked = !!s.published;
    sesPreview();
    f.scrollIntoView({ behavior: 'smooth' });
  }
  $('#sesBody').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-sedit]'), du = e.target.closest('[data-sdup]'), del = e.target.closest('[data-sdel]');
    const find = (id) => D.sessions.find((x) => String(x.id) === id);
    if (ed) {
      const s = find(ed.dataset.sedit);
      resetSesForm();
      $('#sesForm').id.value = s.id;
      $('#sesFormTitle').textContent = '✏️ تعديل الموعد';
      $('#sesCancel').classList.remove('hidden');
      fillSes(s);
    }
    if (du) { resetSesForm(); fillSes(find(du.dataset.sdup), 7); $('#sesFormTitle').textContent = '➕ موعد جديد (نسخة بعد أسبوع)'; }
    if (del) {
      if (!confirm('حذف الموعد؟')) return;
      try { await api('/sessions/' + del.dataset.sdel, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });
  $('#sesForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const body = {
      category_id: f.category_id.value, title_ar: f.title_ar.value, title_en: f.title_en.value,
      starts_at: zonedToUtc(f.date.value, f.time.value, f.tz.value).toISOString(),
      duration_min: f.duration_min.value, link: f.link.value, notes_ar: f.notes_ar.value, notes_en: f.notes_en.value,
      published: f.published.checked,
    };
    const id = f.id.value;
    try {
      await api(id ? '/sessions/' + id : '/sessions', { method: id ? 'PUT' : 'POST', json: body });
      resetSesForm();
      await reload();
      setMsg($('#sesMsg'), 'اتحفظ ✅', true);
    } catch (err) { setMsg($('#sesMsg'), err.message); }
  });

  // ---------- students ----------
  function renderEnrollGrid(selected = []) {
    $('#enrollGrid').innerHTML = D.categories.filter((c) => !c.is_free).map((c) => {
      const en = selected.find((x) => x.category_id === c.id);
      const exp = en && en.expires_at ? utcToZoned(en.expires_at, 'Africa/Cairo').date : '';
      return `<div class="enroll-row"><label><input type="checkbox" data-en="${c.id}" ${en ? 'checked' : ''}> ${esc(c.icon)} ${esc(c.name_ar)}</label>
        <input type="date" data-exp="${c.id}" value="${exp}" title="ينتهي في (اختياري)"></div>`;
    }).join('') || '<p class="hint">مفيش كورسات بالاشتراك — كل الكورسات مجانية.</p>';
  }
  function collectEnrollments() {
    return $$('#enrollGrid [data-en]').filter((x) => x.checked).map((x) => {
      const exp = $(`#enrollGrid [data-exp="${x.dataset.en}"]`).value;
      return { category_id: Number(x.dataset.en), expires_at: exp ? zonedToUtc(exp, '23:59', 'Africa/Cairo').toISOString() : null };
    });
  }
  function resetStForm() {
    const f = $('#stForm');
    f.reset(); f.id.value = ''; f.request_id.value = ''; f.active.checked = true;
    $('#stFormTitle').textContent = '➕ طالب جديد';
    $('#stCancel').classList.add('hidden');
    $('#resetWrap').classList.add('hidden');
    $('#pwLabel').textContent = 'الباسورد';
    f.password.placeholder = 'سيبه فاضي وهيتعمل باسورد أوتوماتيك';
    renderEnrollGrid();
  }
  $('#stCancel').addEventListener('click', resetStForm);
  $('#stForm').name.addEventListener('blur', () => {
    const f = $('#stForm');
    if (f.username.value.trim()) return;
    const latin = f.name.value.trim().toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.');
    const digits = f.phone.value.replace(/\D/g, '').slice(-4);
    f.username.value = latin.length >= 3 ? latin : 'student' + (digits || Math.floor(1000 + Math.random() * 9000));
  });

  function showCreds(st, password, phone) {
    const site = location.origin;
    const courses = D.enrollments.filter((e) => e.student_id === st.id).map((e) => cat(e.category_id)).filter(Boolean).map((c) => c.name_ar);
    const msg = `أهلاً ${st.name} 👋\nاشتراكك اتفعّل${courses.length ? ' في: ' + courses.join('، ') : ''} ✅\n\nادخل من هنا: ${site}/#login\n👤 اسم المستخدم: ${st.username}\n🔑 الباسورد: ${password}\n\nتقدر تغيّر الباسورد من "حسابي" بعد ما تدخل.`;
    const wa = phone ? `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}` : '';
    const box = $('#credBox');
    box.innerHTML = `<b>✅ بيانات الدخول — احفظها أو ابعتها دلوقتي (الباسورد مش هيظهر تاني):</b><pre>${esc(msg)}</pre>
      <div class="actions">${wa ? `<a class="btn primary sm" href="${esc(wa)}" target="_blank" rel="noopener">📲 ابعتها له على واتساب</a>` : ''}
      <button class="btn ghost sm" type="button" id="copyCred">📋 نسخ</button><button class="btn ghost sm" type="button" id="hideCred">إخفاء</button></div>`;
    box.classList.remove('hidden');
    $('#copyCred').onclick = () => navigator.clipboard.writeText(msg).then(() => ($('#copyCred').textContent = '✓ اتنسخ'));
    $('#hideCred').onclick = () => box.classList.add('hidden');
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  $('#stForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const id = f.id.value;
    const body = {
      name: f.name.value, username: f.username.value, phone: f.phone.value, email: f.email.value, notes: f.notes.value,
      password: f.password.value, reset_password: f.reset_password.checked, active: f.active.checked,
      enrollments: collectEnrollments(), request_id: f.request_id.value || undefined,
    };
    try {
      const r = await api(id ? '/students/' + id : '/students', { method: id ? 'PUT' : 'POST', json: body });
      const phone = f.phone.value;
      resetStForm();
      await reload();
      if (r.password) showCreds(r.student, r.password, phone);
      setMsg($('#stMsg'), 'اتحفظ ✅', true);
    } catch (err) { setMsg($('#stMsg'), err.message); }
  });

  $('#stQ').addEventListener('input', renderStudents);
  $('#stCatF').addEventListener('change', renderStudents);
  function renderStudents() {
    const q = $('#stQ').value.trim().toLowerCase();
    const cf = $('#stCatF').value;
    const list = D.students.filter((s) => (!q || [s.name, s.username, s.phone, s.email].join(' ').toLowerCase().includes(q)) &&
      (!cf || D.enrollments.some((e) => e.student_id === s.id && String(e.category_id) === cf)));
    $('#stBody').innerHTML = list.map((s) => {
      const ens = D.enrollments.filter((e) => e.student_id === s.id);
      const chips = ens.map((e) => {
        const c = cat(e.category_id);
        const expired = e.expires_at && new Date(e.expires_at) < Date.now();
        return c ? `<span class="tag ${expired ? 'new' : 'ok'}" title="${e.expires_at ? 'ينتهي ' + esc(fmtShort(e.expires_at)) : 'مفتوح'}">${esc(c.icon)} ${esc(c.name_ar)}${expired ? ' (انتهى)' : ''}</span>` : '';
      }).join('');
      const lessonIds = new Set(D.items.filter((i) => i.section === 'video' && ens.some((e) => e.category_id === i.category_id)).map((i) => i.id));
      const done = D.progress.filter((p) => p.student_id === s.id && lessonIds.has(p.item_id)).length;
      const wa = s.phone ? `https://wa.me/${s.phone.replace(/\D/g, '')}` : '';
      return `<tr>
        <td><strong>${esc(s.name)}</strong><div class="hint" dir="ltr">${wa ? `<a href="${esc(wa)}" target="_blank" rel="noopener">${esc(s.phone)}</a>` : ''} ${esc(s.email || '')}</div>${s.notes ? `<div class="hint">${esc(s.notes)}</div>` : ''}</td>
        <td dir="ltr">${esc(s.username)}</td>
        <td>${chips || '<span class="hint">—</span>'}</td>
        <td>${lessonIds.size ? `${done}/${lessonIds.size}` : '—'}</td>
        <td>${s.last_login ? esc(fmtShort(s.last_login)) : '<span class="hint">لسه</span>'}</td>
        <td><span class="tag ${s.active ? 'ok' : 'new'}">${s.active ? 'شغّال' : 'متوقف'}</span></td>
        <td><div class="actions"><button class="btn ghost sm" data-stedit="${s.id}">تعديل</button><button class="btn ghost sm" data-streset="${s.id}">🔑 باسورد جديد</button><button class="btn sm danger" data-stdel="${s.id}">حذف</button></div></td>
      </tr>`;
    }).join('') || '<tr><td colspan="7" class="muted">مفيش طلاب لسه — ضيف طالب من فوق أو من تاب الطلبات.</td></tr>';
  }
  $('#stBody').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-stedit]'), rs = e.target.closest('[data-streset]'), del = e.target.closest('[data-stdel]');
    const find = (id) => D.students.find((x) => String(x.id) === id);
    if (ed) {
      const s = find(ed.dataset.stedit);
      const f = $('#stForm');
      resetStForm();
      ['id', 'name', 'username', 'phone', 'email', 'notes'].forEach((k) => (f[k].value = s[k] ?? ''));
      f.active.checked = !!s.active;
      $('#stFormTitle').textContent = '✏️ تعديل: ' + s.name;
      $('#stCancel').classList.remove('hidden');
      $('#resetWrap').classList.remove('hidden');
      $('#pwLabel').textContent = 'باسورد جديد (اختياري)';
      f.password.placeholder = 'سيبه فاضي عشان الباسورد يفضل زي ما هو';
      renderEnrollGrid(D.enrollments.filter((x) => x.student_id === s.id));
      f.scrollIntoView({ behavior: 'smooth' });
    }
    if (rs) {
      const s = find(rs.dataset.streset);
      if (!confirm(`تعمل باسورد جديد لـ ${s.name}؟ هيخرج من أي جهاز داخل منه.`)) return;
      try {
        const r = await api('/students/' + s.id, { method: 'PUT', json: { ...s, reset_password: true, enrollments: D.enrollments.filter((x) => x.student_id === s.id) } });
        await reload();
        goTab('students');
        showCreds(r.student, r.password, s.phone);
      } catch (err) { alert(err.message); }
    }
    if (del) {
      const s = find(del.dataset.stdel);
      if (!confirm(`حذف الطالب ${s.name} واشتراكاته وتقدّمه؟`)) return;
      try { await api('/students/' + s.id, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });

  // ---------- requests ----------
  $('#reqStatusF').addEventListener('change', renderRequests);
  function renderRequests() {
    const sf = $('#reqStatusF').value;
    const list = D.requests.filter((r) => !sf || r.status === sf);
    $('#reqBody').innerHTML = list.map((r) => {
      const wa = 'https://wa.me/' + String(r.phone).replace(/[^\d]/g, '');
      const c = cat(r.category_id);
      return `<tr>
        <td style="white-space:nowrap">${esc(fmtShort(r.created_at))}</td>
        <td>${esc(r.name)}</td>
        <td dir="ltr"><a href="${esc(wa)}" target="_blank" rel="noopener">${esc(r.phone)}</a></td>
        <td>${c ? esc(c.icon + ' ' + c.name_ar) + '<br>' : ''}<span class="hint">${esc(r.item_title && (!c || r.item_title !== c.name_ar) ? r.item_title : '')}</span></td>
        <td style="white-space:pre-wrap;max-width:260px">${esc(r.message)}</td>
        <td><select data-status="${r.id}">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${r.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select></td>
        <td><div class="actions">${c && !c.is_free ? `<button class="btn primary sm" data-mkst="${r.id}">👤 اعمله حساب</button>` : ''}<button class="btn sm danger" data-rdel="${r.id}">حذف</button></div></td></tr>`;
    }).join('') || '<tr><td colspan="7" class="muted">مفيش طلبات.</td></tr>';
  }
  $('#reqBody').addEventListener('change', async (e) => {
    const s = e.target.closest('[data-status]');
    if (!s) return;
    try {
      await api('/requests/' + s.dataset.status, { method: 'PATCH', json: { status: s.value } });
      D.requests.find((r) => String(r.id) === s.dataset.status).status = s.value;
      renderDash();
    } catch (err) { alert(err.message); }
  });
  $('#reqBody').addEventListener('click', async (e) => {
    const mk = e.target.closest('[data-mkst]');
    if (mk) {
      const r = D.requests.find((x) => String(x.id) === mk.dataset.mkst);
      const existing = D.students.find((s) => s.phone && s.phone.replace(/\D/g, '').slice(-9) === String(r.phone).replace(/\D/g, '').slice(-9));
      goTab('students');
      resetStForm();
      const f = $('#stForm');
      if (existing) {
        $(`#stBody [data-stedit="${existing.id}"]`).click();
        const box = $(`#enrollGrid [data-en="${r.category_id}"]`);
        if (box) box.checked = true;
        setMsg($('#stMsg'), `الرقم ده عنده حساب قبل كده (${existing.username}) — اتعلّم على الكورس، دوس حفظ.`, true);
      } else {
        f.name.value = r.name; f.phone.value = r.phone; f.request_id.value = r.id;
        f.name.dispatchEvent(new Event('blur'));
        const box = $(`#enrollGrid [data-en="${r.category_id}"]`);
        if (box) box.checked = true;
        $('#stFormTitle').textContent = '➕ حساب جديد من طلب ' + r.name;
      }
    }
    const d = e.target.closest('[data-rdel]');
    if (d && confirm('حذف الطلب؟')) {
      try { await api('/requests/' + d.dataset.rdel, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });

  // ---------- settings ----------
  const PF = ['site_ar', 'site_en', 'name_ar', 'name_en', 'title_ar', 'title_en', 'bio_ar', 'bio_en', 'email', 'linkedin', 'youtube', 'github', 'whatsapp'];
  function tzRow(z = {}) {
    const opts = TZ_LIST.map(([tz, ar]) => `<option value="${tz}" ${tz === z.tz ? 'selected' : ''}>${ar} — ${tz}</option>`).join('') +
      (z.tz && !TZ_LIST.some((x) => x[0] === z.tz) ? `<option value="${esc(z.tz)}" selected>${esc(z.tz)}</option>` : '');
    const div = document.createElement('div');
    div.className = 'tz-row';
    div.innerHTML = `<label>المنطقة<select data-k="tz">${opts}</select></label>
      <label>الاسم بالعربي<input data-k="ar" value="${esc(z.ar || '')}"></label>
      <label>English<input data-k="en" dir="ltr" value="${esc(z.en || '')}"></label>
      <label>علم<input data-k="flag" value="${esc(z.flag || '')}" maxlength="8"></label>
      <button type="button" class="btn ghost sm" data-rmtz>✕</button>`;
    div.querySelector('[data-k=tz]').addEventListener('change', (e) => {
      const m = TZ_LIST.find((x) => x[0] === e.target.value);
      if (m) { div.querySelector('[data-k=ar]').value = m[1]; div.querySelector('[data-k=en]').value = m[2]; div.querySelector('[data-k=flag]').value = m[3]; }
    });
    div.querySelector('[data-rmtz]').addEventListener('click', () => div.remove());
    return div;
  }
  function fillSettings() {
    const p = D.profile || {};
    const f = $('#profileForm');
    PF.forEach((k) => (f[k].value = p[k] || ''));
    f.skills.value = (p.skills || []).join(', ');
    f.students.value = (p.stats && p.stats.students) || '';
    f.years.value = (p.stats && p.stats.years) || '';
    const box = $('#tzRows');
    box.innerHTML = '';
    zones().forEach((z) => box.appendChild(tzRow(z)));
    const sec = p.secrets || {};
    $$('[data-sec]').forEach((i) => { i.value = sec[i.dataset.sec] || ''; i.placeholder = sec['has_' + i.dataset.sec] ? '•••••• محفوظ' : i.placeholder.replace('•••••• محفوظ', ''); });
    $$('[data-has]').forEach((el) => { el.textContent = sec['has_' + el.dataset.has] ? '✓ محفوظ' : ''; });
    f.allow_signup.checked = p.allow_signup !== false;
    $('#pmRows').innerHTML = '';
    (p.payment_methods || []).forEach((m) => $('#pmRows').appendChild(pmRow(m)));
    $('#expRows').innerHTML = '';
    (p.experience || []).forEach((x) => $('#expRows').appendChild(expRow(x)));
    $('#cvCur').innerHTML = p.cv_url ? `الحالي: <a href="${esc(p.cv_url)}" target="_blank">${esc(p.cv_name || 'CV')}</a> · <button type="button" class="linkish" id="cvRemove">امسحه</button>` : 'لسه مارفعتش CV';
  }
  $('#addTz').addEventListener('click', () => {
    if ($$('#tzRows .tz-row').length >= 6) return alert('أقصى حاجة 6 توقيتات');
    const z = TZ_LIST.find((x) => !$$('#tzRows [data-k=tz]').some((s) => s.value === x[0]));
    $('#tzRows').appendChild(tzRow(z ? { tz: z[0], ar: z[1], en: z[2], flag: z[3] } : {}));
  });
  $('#profileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const data = {};
    PF.forEach((k) => (data[k] = f[k].value.trim()));
    data.skills = f.skills.value.split(',').map((s) => s.trim()).filter(Boolean);
    data.stats = { students: f.students.value.trim(), years: f.years.value.trim() };
    data.timezones = $$('#tzRows .tz-row').map((row) => Object.fromEntries($$('[data-k]', row).map((i) => [i.dataset.k, i.value.trim()])));
    if (!data.timezones.length) return setMsg($('#profileMsg'), 'لازم توقيت واحد على الأقل.');
    data.secrets = Object.fromEntries($$('[data-sec]').map((i) => [i.dataset.sec, i.value.trim()]));
    data.allow_signup = f.allow_signup.checked;
    data.payment_methods = $$('#pmRows .pm-row').map(readPm).filter((m) => m.name_ar);
    data.experience = $$('#expRows .exp-row').map(readExp).filter((x) => x.title_ar);
    const fd = new FormData();
    fd.set('data', JSON.stringify(data));
    if (f.avatar.files.length) fd.set('avatar', f.avatar.files[0]);
    try {
      await api('/profile', { method: 'PUT', body: fd });
      f.avatar.value = '';
      await reload();
      setMsg($('#profileMsg'), 'اتحفظ ✅', true);
    } catch (err) { setMsg($('#profileMsg'), err.message); }
  });
  $('#testWa').addEventListener('click', async () => {
    try {
      const r = await api('/test-notify', { method: 'POST' });
      const name = { whatsapp: 'واتساب', telegram: 'تليجرام', email: 'إيميل' };
      const parts = Object.entries(r).map(([k, v]) => `${name[k] || k}: ${v.ok ? '✅' : v.skipped ? '— مش متظبط' : '❌ ' + (v.reason || '')}`);
      const ok = Object.values(r).some((v) => v.ok);
      setMsg($('#profileMsg'), (ok ? 'اتبعت — ' : 'ماوصلش — احفظ الإعدادات الأول. ') + parts.join(' · '), ok);
    } catch (err) { setMsg($('#profileMsg'), 'فشل: ' + err.message); }
  });

  // ======================= prices (several currencies) =======================
  function priceRow(p = {}) {
    const d = document.createElement('div');
    d.className = 'price-row';
    d.innerHTML = `<select data-k="currency">${CURRENCIES.map(([c, n]) => `<option value="${c}" ${c === p.currency ? 'selected' : ''}>${c} — ${n}</option>`).join('')}</select>
      <input data-k="amount" type="number" min="0" step="0.01" value="${esc(p.amount ?? '')}" placeholder="المبلغ" />
      <button type="button" class="btn ghost sm" data-rm>✕</button>`;
    d.querySelector('[data-rm]').addEventListener('click', () => d.remove());
    return d;
  }
  function renderPriceRows(list) {
    const box = $('#priceRows');
    box.innerHTML = '';
    list.forEach((p) => box.appendChild(priceRow(p)));
  }
  function collectPrices() {
    return $$('#priceRows .price-row').map((r) => ({ currency: r.querySelector('[data-k=currency]').value, amount: Number(r.querySelector('[data-k=amount]').value) }))
      .filter((p) => p.amount > 0);
  }
  $('#addPrice').addEventListener('click', () => {
    const used = collectPrices().map((p) => p.currency);
    const next = CURRENCIES.find(([c]) => !used.includes(c));
    $('#priceRows').appendChild(priceRow({ currency: next ? next[0] : 'EGP' }));
  });

  // ======================= modules (sections) & quizzes =======================
  const modsOf = (cid) => D.modules.filter((m) => m.category_id === cid).sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
  function fillModSelect(value) {
    const cid = Number($('#catSelect').value);
    const sel = $('#modSelect');
    const v = value !== undefined ? value : sel.value;
    sel.innerHTML = '<option value="">— بدون قسم —</option>' + modsOf(cid).map((m) => `<option value="${m.id}">${esc(m.title_ar)}</option>`).join('');
    sel.value = v || '';
  }
  $('#catSelect').addEventListener('change', () => fillModSelect(''));
  let learnCat = null;
  function renderLearn() {
    const sel = $('#learnCat');
    const keep = sel.value || learnCat || (D.categories[0] && D.categories[0].id) || '';
    sel.innerHTML = courseOptions();
    sel.value = keep;
    if (sel.selectedIndex < 0) sel.selectedIndex = 0;
    learnCat = Number(sel.value) || null;
    const mods = modsOf(learnCat);
    $('#modBody').innerHTML = mods.map((m) => {
      const n = D.items.filter((i) => i.module_id === m.id).length;
      return `<tr><td>#${m.sort_order}</td><td><b>${esc(m.title_ar)}</b><div class="hint" dir="ltr">${esc(m.title_en || '')}</div></td><td>${n} درس</td>
        <td><div class="actions"><button class="btn ghost sm" data-medit="${m.id}">تعديل</button><button class="btn sm danger" data-mdel="${m.id}">حذف</button></div></td></tr>`;
    }).join('') || '<tr><td class="muted">مفيش أقسام للكورس ده — كل الدروس هتظهر في قائمة واحدة.</td></tr>';
    const qz = D.quizzes.filter((q) => q.category_id === learnCat).sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
    $('#quizBody').innerHTML = qz.map((q) => {
      const m = D.modules.find((x) => x.id === q.module_id);
      const att = D.attempts.filter((a) => a.quiz_id === q.id);
      const passed = new Set(att.filter((a) => a.passed).map((a) => a.student_id)).size;
      return `<tr><td><b>${esc(q.title_ar)}</b><div class="hint">${m ? '📂 بعد: ' + esc(m.title_ar) : '🏁 اختبار نهائي'} · ${(q.questions || []).length} سؤال · نجاح ${q.pass_pct}%</div></td>
        <td class="hint">${att.length} محاولة · ${passed} نجح</td>
        <td><span class="tag ${q.published ? 'ok' : ''}">${q.published ? 'منشور' : 'مخفي'}</span></td>
        <td><div class="actions"><button class="btn ghost sm" data-qedit="${q.id}">تعديل</button><button class="btn sm danger" data-qdel="${q.id}">حذف</button></div></td></tr>`;
    }).join('') || '<tr><td class="muted">مفيش اختبارات للكورس ده لسه.</td></tr>';
    // certificates
    $('#certStudent').innerHTML = '<option value="">— الطالب —</option>' + D.students.map((s) => `<option value="${s.id}">${esc(s.name)} (${esc(s.username)})</option>`).join('');
    $('#certCat').innerHTML = courseOptions();
    $('#certBody').innerHTML = D.certificates.map((c) => {
      const st = D.students.find((s) => s.id === c.student_id);
      return `<tr><td dir="ltr"><a href="/certificate/${esc(c.code)}" target="_blank">${esc(c.code)}</a></td><td>${esc(c.student_name || (st && st.name) || '')}</td>
        <td>${esc(c.course_name || catName(c.category_id))}</td><td>${esc(fmtShort(c.issued_at))}</td>
        <td><button class="btn sm danger" data-certdel="${esc(c.code)}">إلغاء</button></td></tr>`;
    }).join('') || '<tr><td colspan="5" class="muted">لسه مفيش شهادات.</td></tr>';
  }
  $('#learnCat').addEventListener('change', () => { learnCat = Number($('#learnCat').value); resetModForm(); $('#quizEditor').classList.add('hidden'); renderLearn(); });
  function resetModForm() {
    const f = $('#modForm');
    f.reset(); f.id.value = ''; f.sort_order.value = modsOf(learnCat).length + 1;
    $('#modCancel').classList.add('hidden');
  }
  $('#modCancel').addEventListener('click', resetModForm);
  $('#modForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const id = f.id.value;
    try {
      await api(id ? '/modules/' + id : '/modules', { method: id ? 'PUT' : 'POST', json: { category_id: learnCat, title_ar: f.title_ar.value.trim(), title_en: f.title_en.value.trim(), sort_order: f.sort_order.value } });
      await reload(); resetModForm(); setMsg($('#modMsg'), 'اتحفظ ✅', true);
    } catch (err) { setMsg($('#modMsg'), err.message); }
  });
  $('#modBody').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-medit]'), del = e.target.closest('[data-mdel]');
    if (ed) {
      const m = D.modules.find((x) => String(x.id) === ed.dataset.medit);
      const f = $('#modForm');
      f.id.value = m.id; f.title_ar.value = m.title_ar; f.title_en.value = m.title_en || ''; f.sort_order.value = m.sort_order;
      $('#modCancel').classList.remove('hidden');
      f.title_ar.focus();
    }
    if (del && confirm('حذف القسم؟ الدروس اللي جواه هتفضل موجودة بس من غير قسم.')) {
      try { await api('/modules/' + del.dataset.mdel, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });

  function qRow(q = { q: '', options: ['', ''], correct: 0, explain: '' }) {
    const d = document.createElement('div');
    d.className = 'q-row';
    const name = 'c' + Math.random().toString(36).slice(2);
    const optHtml = (o, j) => `<div class="q-opt"><input type="radio" name="${name}" value="${j}" ${j === q.correct ? 'checked' : ''} title="الإجابة الصح"><input type="text" data-opt value="${esc(o)}" placeholder="اختيار ${j + 1}"></div>`;
    d.innerHTML = `<button type="button" class="btn ghost sm rm" data-rm>✕</button>
      <label>السؤال<input data-q value="${esc(q.q)}" /></label>
      <div class="hint">اختار الدايرة جنب الإجابة الصح 👇</div>
      <div class="q-opts">${q.options.map(optHtml).join('')}</div>
      <button type="button" class="btn ghost sm" data-addopt>➕ اختيار</button>
      <label>شرح الإجابة (اختياري — بيظهر بعد التسليم)<input data-explain value="${esc(q.explain || '')}" /></label>`;
    d.querySelector('[data-rm]').addEventListener('click', () => d.remove());
    d.querySelector('[data-addopt]').addEventListener('click', () => {
      const box = d.querySelector('.q-opts');
      const j = box.children.length;
      if (j >= 8) return;
      box.insertAdjacentHTML('beforeend', optHtml('', j));
    });
    return d;
  }
  function readQ(d) {
    const opts = $$('[data-opt]', d).map((i) => i.value.trim());
    const checked = d.querySelector('input[type=radio]:checked');
    let correct = checked ? Number(checked.value) : 0;
    const kept = [];
    let newCorrect = 0;
    opts.forEach((o, j) => { if (o) { if (j === correct) newCorrect = kept.length; kept.push(o); } });
    return { q: d.querySelector('[data-q]').value.trim(), options: kept, correct: newCorrect, explain: d.querySelector('[data-explain]').value.trim() };
  }
  function openQuiz(q) {
    const f = $('#quizForm');
    f.reset();
    f.id.value = q ? q.id : '';
    $('#quizMod').innerHTML = '<option value="">🏁 اختبار نهائي (آخر الكورس)</option>' + modsOf(learnCat).map((m) => `<option value="${m.id}">بعد: ${esc(m.title_ar)}</option>`).join('');
    if (q) {
      ['title_ar', 'title_en', 'pass_pct', 'sort_order'].forEach((k) => (f[k].value = q[k] ?? ''));
      f.module_id.value = q.module_id || '';
      f.published.checked = !!q.published;
    } else { f.pass_pct.value = 60; f.published.checked = true; f.sort_order.value = D.quizzes.filter((x) => x.category_id === learnCat).length + 1; }
    $('#qRows').innerHTML = '';
    (q && q.questions && q.questions.length ? q.questions : [undefined]).forEach((x) => $('#qRows').appendChild(qRow(x)));
    $('#quizTitle').textContent = q ? '✏️ تعديل: ' + q.title_ar : '➕ اختبار جديد — ' + catName(learnCat);
    $('#quizMsg').textContent = '';
    $('#pasteBox').classList.add('hidden');
    $('#quizEditor').classList.remove('hidden');
    $('#quizEditor').scrollIntoView({ behavior: 'smooth' });
  }
  $('#newQuiz').addEventListener('click', () => { if (!learnCat) return alert('اعمل كورس الأول'); openQuiz(null); });
  $('#quizCancel').addEventListener('click', () => $('#quizEditor').classList.add('hidden'));
  $('#addQ').addEventListener('click', () => $('#qRows').appendChild(qRow()));
  $('#pasteQ').addEventListener('click', () => $('#pasteBox').classList.toggle('hidden'));
  $('#pasteApply').addEventListener('click', () => {
    const blocks = $('#pasteText').value.split(/\n\s*\n/).map((b) => b.split('\n').map((x) => x.trim()).filter(Boolean)).filter((b) => b.length >= 3);
    if (!blocks.length) return alert('مفيش أسئلة بالشكل ده — سؤال في سطر وتحته الاختيارات، وسطر فاضي بين الأسئلة.');
    // drop the empty starter question
    $$('#qRows .q-row').forEach((d) => { if (!readQ(d).q) d.remove(); });
    blocks.forEach((b) => {
      const opts = b.slice(1);
      let correct = opts.findIndex((o) => o.startsWith('*'));
      $('#qRows').appendChild(qRow({ q: b[0], options: opts.map((o) => o.replace(/^\*\s*/, '')), correct: correct < 0 ? 0 : correct, explain: '' }));
    });
    $('#pasteText').value = '';
    $('#pasteBox').classList.add('hidden');
  });
  $('#quizForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const questions = $$('#qRows .q-row').map(readQ).filter((q) => q.q && q.options.length >= 2);
    if (!questions.length) return setMsg($('#quizMsg'), 'ضيف سؤال واحد على الأقل وفيه اختيارين.');
    const body = { category_id: learnCat, title_ar: f.title_ar.value.trim(), title_en: f.title_en.value.trim(), module_id: f.module_id.value || null, pass_pct: f.pass_pct.value, sort_order: f.sort_order.value, published: f.published.checked, questions };
    const id = f.id.value;
    try {
      await api(id ? '/quizzes/' + id : '/quizzes', { method: id ? 'PUT' : 'POST', json: body });
      await reload();
      $('#quizEditor').classList.add('hidden');
      toastAdmin('اتحفظ الاختبار ✅');
    } catch (err) { setMsg($('#quizMsg'), err.message); }
  });
  $('#quizBody').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-qedit]'), del = e.target.closest('[data-qdel]');
    if (ed) openQuiz(D.quizzes.find((q) => String(q.id) === ed.dataset.qedit));
    if (del && confirm('حذف الاختبار ونتايجه؟')) {
      try { await api('/quizzes/' + del.dataset.qdel, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });
  $('#certForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    try {
      const r = await api('/certificates', { method: 'POST', json: { student_id: f.student_id.value, category_id: f.category_id.value } });
      await reload();
      window.open('/certificate/' + r.code, '_blank');
    } catch (err) { alert(err.message); }
  });
  $('#certBody').addEventListener('click', async (e) => {
    const d = e.target.closest('[data-certdel]');
    if (d && confirm('إلغاء الشهادة؟ لينك التحقق هيبطل يشتغل.')) {
      try { await api('/certificates/' + encodeURIComponent(d.dataset.certdel), { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });
  function toastAdmin(text) { setMsg($('#modMsg'), text, true); }

  // ======================= payments =======================
  const ORD = { pending: '<span class="tag new">⏳ قيد المراجعة</span>', approved: '<span class="tag ok">✅ اتأكد</span>', rejected: '<span class="tag">❌ مرفوض</span>' };
  const methodName = (id) => { const m = (D.profile.payment_methods || []).find((x) => x.id === id); return m ? `${m.icon || ''} ${m.name_ar}` : id || '—'; };
  $('#ordStatusF').addEventListener('change', renderOrders);
  function renderOrders() {
    const pend = D.orders.filter((o) => o.status === 'pending').length;
    $('#ordCount').textContent = pend ? `(${pend})` : '';
    const rev = {};
    D.orders.filter((o) => o.status === 'approved').forEach((o) => { rev[o.currency] = (rev[o.currency] || 0) + Number(o.amount || 0); });
    const month = new Date(); month.setDate(1); month.setHours(0, 0, 0, 0);
    const revM = {};
    D.orders.filter((o) => o.status === 'approved' && new Date(o.decided_at || o.created_at) >= month).forEach((o) => { revM[o.currency] = (revM[o.currency] || 0) + Number(o.amount || 0); });
    $('#revKpis').innerHTML = [
      [pend, 'محتاج مراجعة'],
      [Object.entries(revM).map(([c, a]) => money(a, c)).join('<br>') || '0', 'إيراد الشهر ده'],
      [Object.entries(rev).map(([c, a]) => money(a, c)).join('<br>') || '0', 'إجمالي الإيراد'],
    ].map(([n, l]) => `<div class="kpi"><b style="font-size:20px">${n}</b><span>${l}</span></div>`).join('');
    const sf = $('#ordStatusF').value;
    const list = D.orders.filter((o) => !sf || o.status === sf);
    $('#ordBody').innerHTML = list.map((o) => {
      const st = D.students.find((s) => s.id === o.student_id);
      const wa = st && st.phone ? 'https://wa.me/' + st.phone.replace(/\D/g, '') : '';
      return `<tr>
        <td style="white-space:nowrap">${esc(fmtShort(o.created_at))}</td>
        <td>${st ? `<b>${esc(st.name)}</b><div class="hint" dir="ltr">${wa ? `<a href="${esc(wa)}" target="_blank" rel="noopener">${esc(st.phone)}</a>` : ''} ${esc(st.username)}</div>` : '—'}</td>
        <td>${esc(o.course_name || catName(o.category_id))}</td>
        <td><b>${esc(money(o.amount, o.currency))}</b></td>
        <td>${esc(methodName(o.method))}</td>
        <td style="max-width:220px;white-space:pre-wrap">${esc(o.reference || '')}${o.note ? `<div class="hint">${esc(o.note)}</div>` : ''}${o.admin_note ? `<div class="hint">📝 ${esc(o.admin_note)}</div>` : ''}</td>
        <td>${ORD[o.status] || esc(o.status)}</td>
        <td><div class="actions">
          ${o.receipt_path ? `<button class="btn ghost sm" data-receipt="${o.id}">🧾 الإيصال</button>` : ''}
          ${o.status !== 'approved' ? `<button class="btn primary sm" data-approve="${o.id}">✅ تأكيد</button>` : ''}
          ${o.status === 'pending' ? `<button class="btn ghost sm" data-reject="${o.id}">❌ رفض</button>` : ''}
          <button class="btn sm danger" data-odel="${o.id}">حذف</button></div></td></tr>`;
    }).join('') || `<tr><td colspan="8" class="muted">${sf === 'pending' ? 'مفيش مدفوعات محتاجة مراجعة 👌' : 'مفيش مدفوعات.'}</td></tr>`;
  }
  $('#ordBody').addEventListener('click', async (e) => {
    const rc = e.target.closest('[data-receipt]'), ap = e.target.closest('[data-approve]'), rj = e.target.closest('[data-reject]'), del = e.target.closest('[data-odel]');
    try {
      if (rc) { const w = window.open('', '_blank'); const r = await api(`/orders/${rc.dataset.receipt}/receipt`); if (w) w.location = r.url; else location.href = r.url; }
      if (ap) {
        if (!confirm('تأكيد الدفع وفتح الكورس للطالب؟')) return;
        const w = window.open('', '_blank');
        const r = await api(`/orders/${ap.dataset.approve}/approve`, { method: 'POST', json: {} });
        if (r.whatsapp && w) w.location = r.whatsapp; else if (w) w.close();
        await reload();
      }
      if (rj) {
        const note = prompt('سبب الرفض (بيتكتب في رسالة الواتساب للطالب):', 'الإيصال مش واضح');
        if (note === null) return;
        const w = window.open('', '_blank');
        const r = await api(`/orders/${rj.dataset.reject}/reject`, { method: 'POST', json: { admin_note: note } });
        if (r.whatsapp && w) w.location = r.whatsapp; else if (w) w.close();
        await reload();
      }
      if (del && confirm('حذف عملية الدفع والإيصال بتاعها؟ (الاشتراك مش هيتلغي)')) { await api('/orders/' + del.dataset.odel, { method: 'DELETE' }); await reload(); }
    } catch (err) { alert(err.message); }
  });

  // ======================= payment methods (settings) =======================
  function pmRow(m = {}) {
    const d = document.createElement('div');
    d.className = 'pm-row';
    d.dataset.id = m.id || '';
    const cur = m.currencies || [];
    d.innerHTML = `<button type="button" class="btn ghost sm rm" data-rm>✕</button>
      <div class="row4">
        <label>الاسم بالعربي<input data-k="name_ar" value="${esc(m.name_ar || '')}" placeholder="فودافون كاش" /></label>
        <label>Name (English)<input data-k="name_en" dir="ltr" value="${esc(m.name_en || '')}" placeholder="Vodafone Cash" /></label>
        <label>أيقونة<input data-k="icon" value="${esc(m.icon || '💳')}" maxlength="8" /></label>
        <div><div class="hint" style="margin-top:6px">بتظهر مع أنهي عملة؟ (فاضي = كلهم)</div><div class="checks" style="gap:10px;margin:4px 0">${CURRENCIES.map(([c]) => `<label class="check"><input type="checkbox" data-cur="${c}" ${cur.includes(c) ? 'checked' : ''}/> ${c}</label>`).join('')}</div></div>
      </div>
      <div class="row2">
        <label>بيانات التحويل بالعربي<textarea data-k="details_ar" rows="3" placeholder="حوّل على رقم 010xxxxxxxx (أحمد إبراهيم)">${esc(m.details_ar || '')}</textarea></label>
        <label>Transfer details (English)<textarea data-k="details_en" rows="3" dir="ltr">${esc(m.details_en || '')}</textarea></label>
      </div>`;
    d.querySelector('[data-rm]').addEventListener('click', () => d.remove());
    return d;
  }
  const readPm = (d) => ({
    id: d.dataset.id || undefined,
    ...Object.fromEntries($$('[data-k]', d).map((i) => [i.dataset.k, i.value.trim()])),
    currencies: $$('[data-cur]', d).filter((i) => i.checked).map((i) => i.dataset.cur),
  });
  $('#addPm').addEventListener('click', () => {
    const presets = [
      { name_ar: 'فودافون كاش', name_en: 'Vodafone Cash', icon: '📱', currencies: ['EGP'] },
      { name_ar: 'إنستاباي', name_en: 'InstaPay', icon: '⚡', currencies: ['EGP'] },
      { name_ar: 'تحويل بنكي', name_en: 'Bank transfer', icon: '🏦', currencies: [] },
      { name_ar: 'STC Pay', name_en: 'STC Pay', icon: '💜', currencies: ['SAR'] },
    ];
    const used = $$('#pmRows .pm-row').map((r) => r.querySelector('[data-k=name_ar]').value);
    $('#pmRows').appendChild(pmRow(presets.find((p) => !used.includes(p.name_ar)) || {}));
  });

  // ======================= experience timeline =======================
  function expRow(x = {}) {
    const d = document.createElement('div');
    d.className = 'exp-row';
    d.innerHTML = `<button type="button" class="btn ghost sm rm" data-rm>✕</button>
      <div class="row4">
        <label>المسمى بالعربي<input data-k="title_ar" value="${esc(x.title_ar || '')}" /></label>
        <label>Title (English)<input data-k="title_en" dir="ltr" value="${esc(x.title_en || '')}" /></label>
        <label>من (سنة-شهر)<input data-k="from" dir="ltr" value="${esc(x.from || '')}" placeholder="2017-08" /></label>
        <label>لحد (فاضي = لحد دلوقتي)<input data-k="to" dir="ltr" value="${esc(x.to || '')}" placeholder="" /></label>
        <label>الجهة بالعربي<input data-k="org" value="${esc(x.org || '')}" /></label>
        <label>Organization (English)<input data-k="org_en" dir="ltr" value="${esc(x.org_en || '')}" /></label>
      </div>
      <div class="row2">
        <label>تفاصيل بالعربي<textarea data-k="desc_ar" rows="2">${esc(x.desc_ar || '')}</textarea></label>
        <label>Details (English)<textarea data-k="desc_en" rows="2" dir="ltr">${esc(x.desc_en || '')}</textarea></label>
      </div>`;
    d.querySelector('[data-rm]').addEventListener('click', () => d.remove());
    return d;
  }
  const readExp = (d) => Object.fromEntries($$('[data-k]', d).map((i) => [i.dataset.k, i.value.trim()]));
  $('#addExp').addEventListener('click', () => $('#expRows').prepend(expRow()));

  // ======================= CV & Telegram =======================
  $('#cvUpload').addEventListener('click', async () => {
    const f = $('#cvFile').files[0];
    if (!f) return alert('اختار ملف الـ CV الأول');
    const fd = new FormData(); fd.set('cv', f);
    try { await api('/cv', { method: 'POST', body: fd }); $('#cvFile').value = ''; await reload(); setMsg($('#profileMsg'), 'اترفع الـ CV ✅', true); } catch (err) { alert(err.message); }
  });
  $('#profileForm').addEventListener('click', async (e) => {
    if (!e.target.closest('#cvRemove')) return;
    if (!confirm('مسح الـ CV من الموقع؟')) return;
    const fd = new FormData(); fd.set('remove', 'true');
    try { await api('/cv', { method: 'POST', body: fd }); await reload(); } catch (err) { alert(err.message); }
  });
  $('#tgDetect').addEventListener('click', async () => {
    try {
      const r = await api('/telegram-chat-id', { method: 'POST', json: { token: $('[data-sec=telegram_token]').value.trim() } });
      $('[data-sec=telegram_chat_id]').value = r.chat_id;
      setMsg($('#profileMsg'), `لقيته ✅ (${r.name}) — دوس «حفظ الإعدادات» تحت.`, true);
    } catch (err) { setMsg($('#profileMsg'), err.message); }
  });

  // ======================= reviews =======================
  $('#revStatusF').addEventListener('change', renderReviews);
  function renderReviews() {
    const pend = D.reviews.filter((r) => !r.approved).length;
    $('#revCount').textContent = pend ? `(${pend})` : '';
    $('#revCat').innerHTML = '<option value="">— عام —</option>' + courseOptions();
    const sf = $('#revStatusF').value;
    const list = D.reviews.filter((r) => !sf || (sf === 'pending' ? !r.approved : r.approved));
    $('#revBody').innerHTML = list.map((r) => `<tr>
      <td style="white-space:nowrap">${esc(fmtShort(r.created_at))}</td>
      <td>${esc(r.name)}${r.student_id ? '<div class="hint">👤 طالب مسجّل</div>' : ''}</td>
      <td>${esc(r.category_id ? catName(r.category_id) : 'عام')}</td>
      <td class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</td>
      <td style="max-width:320px;white-space:pre-wrap">${esc(r.body || '')}</td>
      <td>${r.approved ? '<span class="tag ok">ظاهر</span>' : '<span class="tag new">مستني موافقة</span>'}${r.featured ? '<span class="tag gold">⭐ مميّز</span>' : ''}</td>
      <td><div class="actions">
        <button class="btn ${r.approved ? 'ghost' : 'primary'} sm" data-rapp="${r.id}">${r.approved ? 'إخفاء' : '✅ إظهار'}</button>
        <button class="btn ghost sm" data-rfeat="${r.id}">${r.featured ? 'شيل التمييز' : '⭐ تمييز'}</button>
        <button class="btn sm danger" data-rvdel="${r.id}">حذف</button></div></td></tr>`).join('') || `<tr><td colspan="7" class="muted">${sf === 'pending' ? 'مفيش آراء مستنية موافقة 👌' : 'مفيش آراء لسه.'}</td></tr>`;
  }
  $('#revBody').addEventListener('click', async (e) => {
    const a = e.target.closest('[data-rapp]'), f = e.target.closest('[data-rfeat]'), d = e.target.closest('[data-rvdel]');
    const find = (id) => D.reviews.find((r) => String(r.id) === id);
    try {
      if (a) { const r = find(a.dataset.rapp); await api('/reviews/' + r.id, { method: 'PATCH', json: { approved: !r.approved } }); await reload(); }
      if (f) { const r = find(f.dataset.rfeat); await api('/reviews/' + r.id, { method: 'PATCH', json: { featured: !r.featured, approved: true } }); await reload(); }
      if (d && confirm('حذف الرأي؟')) { await api('/reviews/' + d.dataset.rvdel, { method: 'DELETE' }); await reload(); }
    } catch (err) { alert(err.message); }
  });
  $('#revForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    try {
      await api('/reviews', { method: 'POST', json: { name: f.name.value.trim(), category_id: f.category_id.value, rating: f.rating.value, body: f.body.value.trim(), featured: f.featured.checked, approved: true } });
      f.reset(); await reload(); setMsg($('#revMsg'), 'اتضاف ✅', true);
    } catch (err) { setMsg($('#revMsg'), err.message); }
  });

  // ======================= portfolio works =======================
  function renderProjects() {
    $('#pjBody').innerHTML = D.projects.map((p) => `<tr>
      <td>${p.image_url ? `<img class="mini" src="${esc(p.image_url)}" alt="">` : '<span class="mini">💼</span>'}</td>
      <td><b>${esc(p.title_ar)}</b><div class="hint">#${p.sort_order} · ${esc(p.tags || '')}</div></td>
      <td><span class="tag ${p.published ? 'ok' : ''}">${p.published ? 'منشور' : 'مخفي'}</span></td>
      <td><div class="actions"><button class="btn ghost sm" data-pjedit="${p.id}">تعديل</button><button class="btn sm danger" data-pjdel="${p.id}">حذف</button></div></td></tr>`).join('')
      || '<tr><td class="muted">لسه مفيش أعمال — ضيف أول شغل من فوق (قسم «أعمالي» في الموقع مش هيظهر غير لما تضيف حاجة).</td></tr>';
  }
  function resetPjForm() {
    const f = $('#pjForm');
    f.reset(); f.id.value = ''; f.published.checked = true;
    $('#pjFormTitle').textContent = '➕ شغل جديد';
    $('#pjCancel').classList.add('hidden');
    $('#curPjImg').innerHTML = '';
  }
  $('#pjCancel').addEventListener('click', resetPjForm);
  $('#pjBody').addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-pjedit]'), del = e.target.closest('[data-pjdel]');
    if (ed) {
      const p = D.projects.find((x) => String(x.id) === ed.dataset.pjedit);
      const f = $('#pjForm');
      ['id', 'title_ar', 'title_en', 'desc_ar', 'desc_en', 'tags', 'link', 'sort_order'].forEach((k) => (f[k].value = p[k] ?? ''));
      f.published.checked = !!p.published;
      $('#pjFormTitle').textContent = '✏️ تعديل: ' + p.title_ar;
      $('#pjCancel').classList.remove('hidden');
      $('#curPjImg').innerHTML = p.image_url ? `الحالية: <a href="${esc(p.image_url)}" target="_blank">فتح</a> · <label class="check" style="display:inline-flex"><input type="checkbox" id="rmPjImg"> امسحها</label>` : '';
      f.scrollIntoView({ behavior: 'smooth' });
    }
    if (del && confirm('حذف الشغل ده؟')) {
      try { await api('/projects/' + del.dataset.pjdel, { method: 'DELETE' }); await reload(); } catch (err) { alert(err.message); }
    }
  });
  $('#pjForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const fd = new FormData(f);
    fd.set('published', f.published.checked ? 'true' : 'false');
    if (!f.image.files.length) fd.delete('image');
    if ($('#rmPjImg') && $('#rmPjImg').checked) fd.set('remove_image', 'true');
    const id = f.id.value; fd.delete('id');
    try {
      await api(id ? '/projects/' + id : '/projects', { method: id ? 'PUT' : 'POST', body: fd });
      resetPjForm(); await reload(); setMsg($('#pjMsg'), 'اتحفظ ✅', true);
    } catch (err) { setMsg($('#pjMsg'), err.message); }
  });

  // ======================= visit statistics =======================
  const COUNTRY = { EG: '🇪🇬 مصر', SA: '🇸🇦 السعودية', AE: '🇦🇪 الإمارات', KW: '🇰🇼 الكويت', QA: '🇶🇦 قطر', BH: '🇧🇭 البحرين', OM: '🇴🇲 عُمان', JO: '🇯🇴 الأردن', IQ: '🇮🇶 العراق', LB: '🇱🇧 لبنان', SD: '🇸🇩 السودان', LY: '🇱🇾 ليبيا', TN: '🇹🇳 تونس', DZ: '🇩🇿 الجزائر', MA: '🇲🇦 المغرب', GB: '🇬🇧 بريطانيا', DE: '🇩🇪 ألمانيا', FR: '🇫🇷 فرنسا', US: '🇺🇸 أمريكا', YE: '🇾🇪 اليمن', SY: '🇸🇾 سوريا', PS: '🇵🇸 فلسطين' };
  let statsBusy = false;
  async function loadStats() {
    if (statsBusy || D.upgraded === false) return;
    statsBusy = true;
    try {
      const s = await api('/stats?days=' + $('#statDays').value);
      const today = s.series[s.series.length - 1] || { views: 0, visitors: 0 };
      $('#statKpis').innerHTML = [[s.visitors, 'زائر'], [s.views, 'مشاهدة صفحة'], [today.visitors, 'زائر النهارده'], [s.days ? Math.round(s.visitors / s.days * 10) / 10 : 0, 'متوسط زوار/يوم']]
        .map(([n, l]) => `<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join('');
      const max = Math.max(1, ...s.series.map((d) => d.views));
      const every = Math.ceil(s.series.length / 8);
      $('#statChart').innerHTML = s.series.map((d, i) => `<div class="bar" style="height:${(d.views / max) * 100}%" title="${d.day}: ${d.views} مشاهدة · ${d.visitors} زائر"><i style="height:${d.views ? (d.visitors / d.views) * 100 : 0}%"></i>${i % every === 0 ? `<span class="lbl">${d.day.slice(5)}</span>` : ''}</div>`).join('');
      const rows = (list, fmt) => list.length ? list.map(([k, n]) => `<tr><td>${fmt(k)}</td><td><b>${n}</b></td></tr>`).join('') : '<tr><td class="muted">—</td></tr>';
      $('#statCountries').innerHTML = rows(s.countries, (k) => esc(COUNTRY[k] || k));
      $('#statCourses').innerHTML = rows(s.courses, (k) => esc(catName(k)));
      $('#statRefs').innerHTML = rows(s.referrers, (k) => esc(k));
      $('#statDevices').innerHTML = rows(s.devices, (k) => (k === 'mobile' ? '📱 موبايل' : '💻 كمبيوتر'));
    } catch (err) {
      $('#statKpis').innerHTML = `<p class="hint">الإحصائيات مش متاحة: ${esc(err.message)}</p>`;
    } finally { statsBusy = false; }
  }
  $('#statDays').addEventListener('change', loadStats);

  // ======================= Excel export =======================
  let xlsxLoading = null;
  function loadXlsx() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    xlsxLoading = xlsxLoading || new Promise((ok, fail) => {
      const sc = document.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
      sc.onload = () => ok(window.XLSX);
      sc.onerror = () => { xlsxLoading = null; fail(new Error('ماقدرتش أحمّل مكتبة Excel — اتأكد من النت')); };
      document.head.appendChild(sc);
    });
    return xlsxLoading;
  }
  const dt = (iso) => (iso ? new Date(iso).toLocaleString('en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'short', timeStyle: 'short' }) : '');
  const SHEETS = {
    students: ['الطلاب', () => D.students.map((s) => {
      const ens = D.enrollments.filter((e) => e.student_id === s.id);
      return {
        'الاسم': s.name, 'اسم المستخدم': s.username, 'الموبايل': s.phone || '', 'الإيميل': s.email || '',
        'الكورسات': ens.map((e) => (cat(e.category_id) || {}).name_ar).filter(Boolean).join('، '),
        'عدد الكورسات': ens.length, 'سجّل بنفسه': s.self_registered ? 'نعم' : 'لا', 'الحالة': s.active ? 'شغّال' : 'متوقف',
        'آخر دخول': dt(s.last_login), 'تاريخ التسجيل': dt(s.created_at), 'ملاحظات': s.notes || '',
      };
    })],
    enrollments: ['الاشتراكات', () => D.enrollments.map((e) => {
      const s = D.students.find((x) => x.id === e.student_id) || {};
      const c = cat(e.category_id) || {};
      const lessons = D.items.filter((i) => i.section === 'video' && i.category_id === e.category_id).map((i) => i.id);
      const done = D.progress.filter((p) => p.student_id === e.student_id && lessons.includes(p.item_id)).length;
      const expired = e.expires_at && new Date(e.expires_at) < Date.now();
      return {
        'الطالب': s.name || '', 'اسم المستخدم': s.username || '', 'الموبايل': s.phone || '', 'الكورس': c.name_ar || '',
        'بداية الاشتراك': dt(e.created_at), 'ينتهي': e.expires_at ? dt(e.expires_at) : 'مفتوح', 'الحالة': expired ? 'منتهي' : 'شغّال',
        'الدروس اللي خلصها': done, 'إجمالي الدروس': lessons.length, 'نسبة الإنجاز %': lessons.length ? Math.round((done / lessons.length) * 100) : 0,
        'الشهادة': (D.certificates.find((x) => x.student_id === e.student_id && x.category_id === e.category_id) || {}).code || '',
      };
    })],
    orders: ['المدفوعات', () => D.orders.map((o) => {
      const s = D.students.find((x) => x.id === o.student_id) || {};
      return {
        'التاريخ': dt(o.created_at), 'الطالب': s.name || '', 'الموبايل': s.phone || '', 'الكورس': o.course_name || (cat(o.category_id) || {}).name_ar || '',
        'المبلغ': Number(o.amount || 0), 'العملة': o.currency, 'الطريقة': methodName(o.method).trim(), 'رقم العملية': o.reference || '',
        'ملاحظة الطالب': o.note || '', 'الحالة': { pending: 'قيد المراجعة', approved: 'اتأكد', rejected: 'مرفوض' }[o.status] || o.status,
        'تاريخ القرار': dt(o.decided_at), 'ملاحظتك': o.admin_note || '',
      };
    })],
    requests: ['الطلبات', () => D.requests.map((r) => ({
      'التاريخ': dt(r.created_at), 'الاسم': r.name, 'الموبايل': r.phone, 'الكورس': r.category_id ? (cat(r.category_id) || {}).name_ar || '' : '',
      'بخصوص': r.item_title || '', 'الرسالة': r.message || '', 'الحالة': STATUS[r.status] || r.status,
    }))],
  };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-export]');
    if (!b) return;
    b.disabled = true;
    try {
      const X = await loadXlsx();
      const keys = b.dataset.export === 'all' ? Object.keys(SHEETS) : [b.dataset.export];
      const wb = X.utils.book_new();
      wb.Workbook = { Views: [{ RTL: true }] };
      keys.forEach((k) => {
        const [name, rows] = SHEETS[k];
        const data = rows();
        const ws = X.utils.json_to_sheet(data.length ? data : [{ '—': 'مفيش بيانات' }]);
        const cols = Object.keys(data[0] || { '—': '' });
        ws['!cols'] = cols.map((c) => ({ wch: Math.min(45, Math.max(c.length + 2, ...data.map((r) => String(r[c] ?? '').length + 2))) }));
        X.utils.book_append_sheet(wb, ws, name);
      });
      const day = new Date().toISOString().slice(0, 10);
      X.writeFile(wb, `academy-${b.dataset.export}-${day}.xlsx`);
    } catch (err) { alert(err.message); } finally { b.disabled = false; }
  });

  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  if (pwd) start().catch(logout);
})();
