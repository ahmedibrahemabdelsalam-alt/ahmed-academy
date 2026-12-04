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
      course_none: 'مفيش كورسات بالفلتر ده.', all: 'الكل', other_group: 'كورسات تانية', all_courses: 'كل الكورسات', n_courses: (n) => `${n} كورس`, share_topic: 'انسخ لينك القسم ده', install: 'حمّل التطبيق', installed: 'التطبيق اتثبّت ✅ هتلاقيه على الشاشة',
      ios_title: 'نزّل التطبيق على الآيفون', ios_1: 'افتح الموقع من Safari.', ios_2: 'دوس على زرار المشاركة', ios_3: 'اختار «إضافة إلى الشاشة الرئيسية».', ios_4: 'دوس «إضافة» — وهتلاقي أيقونة الأكاديمية على الشاشة.', sections: 'الأقسام', back: 'رجوع', n_sub: (n) => `${n} قسم فرعي`, all_courses_t: 'كل الكورسات', courses_in: (n) => `كورسات ${n}`, search_res: 'نتايج البحث', empty_topic: 'الكورسات هتنزل هنا قريب 👀', pick_section: 'اختار القسم اللي يهمك',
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
      nav_works: 'أعمالي', cv_download: 'حمّل الـ CV', consult_btn: 'اطلب استشارة أو مشروع', exp_title: 'الخبرات',
      works_kicker: 'نماذج من شغلي', works_title: 'أعمالي', works_sub: 'داشبوردات وتقارير وأنظمة عملتها — محتاج حاجة زيها؟ اطلب استشارة.',
      rev_kicker: 'آراء حقيقية', rev_title: 'قالوا عن الكورسات', rev_summary: (a, n) => `⭐ ${a} من 5 — ${n} رأي`,
      tab_login: 'دخول', tab_register: 'حساب جديد', login_id: 'اسم المستخدم أو الإيميل', forgot_link: 'نسيت الباسورد؟',
      reg_name: 'الاسم بالكامل (هيتكتب في الشهادة)', reg_email: 'الإيميل (عشان لو نسيت الباسورد)', reg_password: 'الباسورد (6 حروف على الأقل)', reg_btn: 'اعمل الحساب',
      reg_title: 'حساب جديد', reg_sub: 'سجّل في دقيقة — وبعدها تقدر تشترك وتتابع تقدّمك وتاخد شهادة.',
      login_sub2: 'ادخل باليوزر أو الإيميل والباسورد.', forgot_title: 'نسيت الباسورد', reset_title: 'باسورد جديد', reset_sub: 'اكتب الباسورد الجديد.',
      forgot_sub: 'اكتب اسم المستخدم أو الإيميل أو رقم الواتساب المسجّل.', forgot_id: 'اسم المستخدم / الإيميل / الرقم', forgot_btn: 'ابعتلي طريقة الاسترجاع', back_login: 'رجوع للدخول',
      forgot_email: '📧 بعتنالك لينك على الإيميل — صالح لمدة ساعة (بُص في الـ Spam كمان).', forgot_admin: '✅ طلبك وصل — هيتبعتلك باسورد جديد على واتساب قريب.',
      reset_expired: 'اللينك ده انتهى أو اتستخدم — اطلب لينك جديد.', reset_ok: 'اتغيّر الباسورد ✅ ودخلت حسابك.',
      reg_ok: (u) => `اتعمل حسابك ✅ اسم المستخدم بتاعك: ${u}`, reg_err: { name: 'اكتب اسمك بالكامل.', phone: 'رقم الواتساب مش صحيح.', email: 'الإيميل مش صحيح.', password: 'الباسورد لازم 6 حروف على الأقل.', email_taken: 'الإيميل ده متسجّل قبل كده — جرّب «نسيت الباسورد».', username_taken: 'اسم المستخدم ده موجود.', signup_closed: 'التسجيل مقفول دلوقتي — اطلب اشتراك من زرار «اطلب دلوقتي».' },
      rev_write: 'اكتب رأيك في الكورس', rev_name: 'الاسم اللي يظهر', rev_body: 'رأيك', rev_send: 'ابعت الرأي', rev_ok: 'شكرًا ✅ رأيك هيظهر بعد المراجعة.', rev_pick: 'اختار عدد النجوم.',
      rev_course: 'آراء الطلاب', rev_none: 'لسه مفيش آراء — كن أول واحد يكتب رأيه.', rev_mine: '✍️ اكتب رأيك', rev_edit: '✍️ عدّل رأيك',
      my_certs: 'شهاداتي', my_orders: 'مدفوعاتي',
      st_pending: '⏳ قيد المراجعة', st_approved: '✅ اتأكد', st_rejected: '❌ مرفوض',
      intro: '🎬 فيديو تعريفي', price_in: 'السعر', or: 'أو',
      pay_title: 'الاشتراك في الكورس', pay_sub: 'حوّل المبلغ بأي طريقة من دول، وارفع صورة الإيصال — وهيتفعّل اشتراكك بعد المراجعة.',
      pay_currency: 'العملة', pay_method: 'طريقة الدفع', pay_details: 'بيانات التحويل', pay_ref: 'رقم العملية / اسم المحوِّل (اختياري)', pay_note: 'ملاحظة (اختياري)',
      pay_receipt: 'صورة الإيصال (صورة أو PDF)', pay_send: 'ابعت الإيصال', pay_ok: '✅ وصلنا الإيصال — هيتفعّل الاشتراك بعد المراجعة وهيوصلك تأكيد.',
      pay_pending: '⏳ عندك طلب دفع قيد المراجعة للكورس ده — هيتفعّل أول ما يتأكد.', pay_need_login: 'اعمل حساب أو ادخل الأول عشان نربط الدفع بحسابك.',
      pay_err: { receipt: 'ارفع صورة الإيصال.', currency: 'اختار العملة.', method: 'اختار طريقة الدفع.', pending_exists: 'عندك طلب قيد المراجعة بالفعل.', not_logged_in: 'لازم تدخل الأول.', big: 'الملف أكبر من 8 ميجا.' },
      pay_or_contact: '💬 أو كلّمني على واتساب', pay_copy: 'نسخ', amount: 'المبلغ',
      quiz: 'اختبار', quiz_n: (n) => `${n} سؤال`, quiz_pass: (p) => `النجاح من ${p}%`, quiz_submit: 'سلّم الإجابات', quiz_retry: 'حاول تاني',
      quiz_passed: (s) => `🎉 نجحت — ${s}%`, quiz_failed: (s, p) => `النتيجة ${s}% — محتاج ${p}% عشان تنجح`, quiz_answer_all: 'جاوب على كل الأسئلة الأول.',
      quiz_login: 'ادخل حسابك عشان تحل الاختبار وتتسجّل نتيجتك.', quiz_best: (s) => `أعلى نتيجة: ${s}%`, quiz_locked: 'الاختبار للمشتركين في الكورس.',
      general: 'عام', final_quiz: 'الاختبار النهائي',
      cert: 'شهادة الإتمام', cert_sub: 'خلّص كل الدروس وانجح في الاختبارات وخد شهادتك PDF برابط تحقق.', cert_get: '🎓 استلم الشهادة', cert_view: '🎓 اعرض شهادتك',
      cert_prog: (a, b, c, d) => `الدروس ${a}/${b}${d ? ` · الاختبارات ${c}/${d}` : ''}`, cert_login: 'ادخل حسابك عشان تتحسب لك الشهادة.', cert_not_ready: 'لسه فاضل دروس أو اختبارات.',
      consult_q: ['استشارة Excel / Power BI', 'داشبورد لشركتي', 'تطبيق ERP / Dynamics', 'تدريب لفريق عمل'],
      present: 'حتى الآن',
    },
    en: {
      nav_courses: 'Courses', nav_schedule: 'Schedule', nav_templates: 'Templates', nav_about: 'About', nav_contact: 'Contact',
      login: 'Log in', learn: 'Learn', hello: (n) => `Hi 👋 I'm ${n}`,
      cta_courses: 'Browse courses', cta_free: 'Start free', cta_request: 'Request now',
      courses_kicker: 'Learn step by step', courses_title: 'Courses',
      courses_sub: 'Free courses are open to everyone; locked courses open for subscribers after logging in.',
      course_search: 'Search courses…', af_all: 'All courses', af_free: 'Free', af_paid: 'Subscription', af_mine: 'My courses',
      course_none: 'No courses match this filter.', all: 'All', other_group: 'Other courses', all_courses: 'All courses', n_courses: (n) => `${n} courses`, share_topic: 'Copy link to this section', install: 'Get the app', installed: 'App installed ✅ find it on your home screen',
      ios_title: 'Install the app on iPhone', ios_1: 'Open the site in Safari.', ios_2: 'Tap the Share button', ios_3: 'Choose “Add to Home Screen”.', ios_4: 'Tap “Add” — the Academy icon is now on your home screen.', sections: 'Sections', back: 'Back', n_sub: (n) => `${n} sub-sections`, all_courses_t: 'All courses', courses_in: (n) => `${n} courses`, search_res: 'Search results', empty_topic: 'Courses are coming here soon 👀', pick_section: 'Pick the section you want',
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
      nav_works: 'Work', cv_download: 'Download CV', consult_btn: 'Request a consultation / project', exp_title: 'Experience',
      works_kicker: 'Selected work', works_title: 'My work', works_sub: 'Dashboards, reports and systems I built — need something similar? Ask for a consultation.',
      rev_kicker: 'Real reviews', rev_title: 'What students say', rev_summary: (a, n) => `⭐ ${a} / 5 — ${n} reviews`,
      tab_login: 'Log in', tab_register: 'Sign up', login_id: 'Username or email', forgot_link: 'Forgot password?',
      reg_name: 'Full name (printed on your certificate)', reg_email: 'Email (for password recovery)', reg_password: 'Password (min 6 chars)', reg_btn: 'Create account',
      reg_title: 'Create account', reg_sub: 'Sign up in a minute — then subscribe, track progress and earn certificates.',
      login_sub2: 'Use your username or email and password.', forgot_title: 'Forgot password', reset_title: 'New password', reset_sub: 'Type your new password.',
      forgot_sub: 'Enter your username, email or registered WhatsApp number.', forgot_id: 'Username / email / number', forgot_btn: 'Send recovery', back_login: 'Back to login',
      forgot_email: '📧 We emailed you a link — valid for one hour (check Spam too).', forgot_admin: "✅ Request received — you'll get a new password on WhatsApp soon.",
      reset_expired: 'This link expired or was used — request a new one.', reset_ok: 'Password changed ✅ you are logged in.',
      reg_ok: (u) => `Account created ✅ your username: ${u}`, reg_err: { name: 'Enter your full name.', phone: 'Invalid WhatsApp number.', email: 'Invalid email.', password: 'Password must be at least 6 characters.', email_taken: 'This email is already registered — try “Forgot password”.', username_taken: 'Username taken.', signup_closed: 'Sign-up is closed right now — send a request instead.' },
      rev_write: 'Review this course', rev_name: 'Display name', rev_body: 'Your review', rev_send: 'Send review', rev_ok: 'Thanks ✅ your review will appear after approval.', rev_pick: 'Pick a star rating.',
      rev_course: 'Student reviews', rev_none: 'No reviews yet — be the first.', rev_mine: '✍️ Write a review', rev_edit: '✍️ Edit your review',
      my_certs: 'My certificates', my_orders: 'My payments',
      st_pending: '⏳ Under review', st_approved: '✅ Confirmed', st_rejected: '❌ Rejected',
      intro: '🎬 Intro video', price_in: 'Price', or: 'or',
      pay_title: 'Subscribe to the course', pay_sub: 'Transfer the amount with any method below and upload the receipt — your access opens after review.',
      pay_currency: 'Currency', pay_method: 'Payment method', pay_details: 'Transfer details', pay_ref: 'Transaction no. / sender name (optional)', pay_note: 'Note (optional)',
      pay_receipt: 'Receipt (image or PDF)', pay_send: 'Send receipt', pay_ok: "✅ Receipt received — access opens after review and you'll get a confirmation.",
      pay_pending: '⏳ You have a payment under review for this course — it opens once confirmed.', pay_need_login: 'Create an account or log in first so we can link the payment to you.',
      pay_err: { receipt: 'Upload the receipt.', currency: 'Pick a currency.', method: 'Pick a payment method.', pending_exists: 'You already have a payment under review.', not_logged_in: 'Please log in first.', big: 'File is larger than 8 MB.' },
      pay_or_contact: '💬 or message me on WhatsApp', pay_copy: 'Copy', amount: 'Amount',
      quiz: 'Quiz', quiz_n: (n) => `${n} questions`, quiz_pass: (p) => `Pass mark ${p}%`, quiz_submit: 'Submit answers', quiz_retry: 'Try again',
      quiz_passed: (s) => `🎉 Passed — ${s}%`, quiz_failed: (s, p) => `Score ${s}% — you need ${p}% to pass`, quiz_answer_all: 'Answer all questions first.',
      quiz_login: 'Log in to take the quiz and save your score.', quiz_best: (s) => `Best score: ${s}%`, quiz_locked: 'This quiz is for course subscribers.',
      general: 'General', final_quiz: 'Final quiz',
      cert: 'Certificate of completion', cert_sub: 'Finish all lessons and pass the quizzes to get a PDF certificate with a verification link.', cert_get: '🎓 Get certificate', cert_view: '🎓 View certificate',
      cert_prog: (a, b, c, d) => `Lessons ${a}/${b}${d ? ` · Quizzes ${c}/${d}` : ''}`, cert_login: 'Log in so your progress counts toward the certificate.', cert_not_ready: 'Some lessons or quizzes are still left.',
      consult_q: ['Excel / Power BI consultation', 'Dashboard for my company', 'ERP / Dynamics implementation', 'Team training'],
      present: 'Present',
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
  let modules = [], quizzes = [], reviews = [], projects = [];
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
  const errOf = (k, code) => (I18N[lang][k] || {})[code] || t('req_err');
  // ---------- prices in several currencies ----------
  const CUR = {
    EGP: { ar: 'ج.م', en: 'EGP' }, SAR: { ar: 'ر.س', en: 'SAR' }, USD: { ar: '$', en: 'USD' }, AED: { ar: 'د.إ', en: 'AED' },
    KWD: { ar: 'د.ك', en: 'KWD' }, QAR: { ar: 'ر.ق', en: 'QAR' }, EUR: { ar: '€', en: 'EUR' },
  };
  const TZ_CUR = { 'Africa/Cairo': 'EGP', 'Asia/Riyadh': 'SAR', 'Asia/Dubai': 'AED', 'Asia/Kuwait': 'KWD', 'Asia/Qatar': 'QAR', 'Asia/Bahrain': 'SAR', 'Asia/Muscat': 'AED' };
  const homeCur = () => store.get('cur', null) || TZ_CUR[myTz] || (/^Europe\//.test(myTz) ? 'EUR' : /^America\//.test(myTz) ? 'USD' : 'EGP');
  const fmtMoney = (p) => `${Number(p.amount).toLocaleString('en', { maximumFractionDigits: 2 })} ${(CUR[p.currency] || {})[lang] || p.currency}`;
  const pricesOf = (c) => (Array.isArray(c.prices) ? c.prices.filter((p) => p && p.currency && Number(p.amount) > 0) : []);
  function bestPrice(c) {
    const ps = pricesOf(c);
    if (!ps.length) return null;
    const h = homeCur();
    return ps.find((p) => p.currency === h) || ps.find((p) => p.currency === 'USD') || ps[0];
  }
  const priceLabel = (c) => { const b = bestPrice(c); return b ? fmtMoney(b) : c.price || ''; };
  const stars = (r) => { const n = Math.round(Number(r) || 0); return '★'.repeat(n) + '☆'.repeat(5 - n); };
  const myOrderFor = (cid) => ((me && me.orders) || []).find((o) => o.category_id === cid && o.status === 'pending');
  const quizzesOf = (cid) => quizzes.filter((q) => q.category_id === cid).sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
  const modulesOf = (cid) => modules.filter((m) => m.category_id === cid).sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
  const bestQuiz = (id) => ((me && me.quizzes) || {})[id];
  const myCert = (cid) => ((me && me.certificates) || []).find((x) => x.category_id === cid);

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
    if (sc) openCheckout(catById(Number(sc.dataset.subCourse)));
    if (e.target.closest('[data-consult]')) openRequest({ kind: 'consult' });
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
    const cv = safeUrl(profile.cv_url);
    $('#cvBtn').classList.toggle('hidden', !cv);
    if (cv) $('#cvBtn').href = cv;
  }

  // ---------- experience timeline, works, reviews ----------
  function ym(v) {
    if (!v) return t('present');
    const m = String(v).match(/^(\d{4})(?:-(\d{1,2}))?/);
    if (!m) return String(v);
    return m[2] ? new Date(Date.UTC(+m[1], +m[2] - 1, 15)).toLocaleDateString(locale(), { month: 'short', year: 'numeric' }) : m[1];
  }
  function renderTimeline() {
    const list = (Array.isArray(profile.experience) ? profile.experience : []).slice()
      .sort((a, b) => String(b.to || '9999').localeCompare(String(a.to || '9999')) || String(b.from || '').localeCompare(String(a.from || '')));
    $('#timelineWrap').classList.toggle('hidden', !list.length);
    $('#timeline').innerHTML = list.map((x, n) => `<li class="reveal" style="--d:${n * 70}ms">
      <span class="tl-dot ${x.to ? '' : 'now'}"></span>
      <div class="tl-card">
        <small class="tl-when">${esc(ym(x.from))} — ${esc(ym(x.to))}</small>
        <b>${esc(L(x, 'title'))}</b>
        <span class="tl-org">${esc(lang === 'en' ? x.org_en || x.org : x.org || x.org_en)}</span>
        ${L(x, 'desc') ? `<p>${esc(L(x, 'desc'))}</p>` : ''}
      </div></li>`).join('');
  }
  function renderWorks() {
    $('#works').classList.toggle('hidden', !projects.length);
    $('#navWorks').classList.toggle('hidden', !projects.length);
    $('#worksGrid').innerHTML = projects.map((x) => {
      const img = safeUrl(x.image_url), link = safeUrl(x.link);
      const tags = (Array.isArray(x.tags) ? x.tags : String(x.tags || '').split(',')).map((y) => String(y).trim()).filter(Boolean);
      return `<article class="work reveal">
        <div class="work-img">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : '<span>📊</span>'}</div>
        <div class="work-body"><h4>${esc(L(x, 'title'))}</h4>${L(x, 'desc') ? `<p>${esc(L(x, 'desc'))}</p>` : ''}
          ${tags.length ? `<div class="work-tags">${tags.map((y) => `<span>${esc(y)}</span>`).join('')}</div>` : ''}
          <div class="work-actions">${link ? `<a class="btn ghost sm" href="${esc(link)}" target="_blank" rel="noopener">↗ ${t('open_link')}</a>` : ''}
          <button class="btn ghost sm" type="button" data-consult>💼 ${t('consult_btn')}</button></div>
        </div></article>`;
    }).join('');
  }
  function reviewCard(r, withCourse) {
    const c = catById(r.category_id);
    return `<figure class="rev reveal"><div class="rev-stars" aria-label="${r.rating}/5">${stars(r.rating)}</div>
      ${r.body ? `<blockquote>${esc(r.body)}</blockquote>` : ''}
      <figcaption><span class="rev-ava">${esc((r.name || '؟').trim()[0])}</span><span><b>${esc(r.name)}</b>
      ${withCourse && c ? `<button type="button" class="rev-course" data-open-course="${esc(c.slug)}">${esc(c.icon || '')} ${esc(L(c, 'name'))}</button>` : ''}</span></figcaption></figure>`;
  }
  function renderReviews() {
    const list = reviews.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || new Date(b.created_at) - new Date(a.created_at));
    const show = list.filter((r) => r.body).slice(0, 9);
    $('#reviews').classList.toggle('hidden', !show.length);
    if (list.length) {
      const avg = Math.round((list.reduce((x, r) => x + r.rating, 0) / list.length) * 10) / 10;
      $('#revSummary').textContent = t('rev_summary', avg, list.length);
    }
    $('#reviewsGrid').innerHTML = show.map((r) => reviewCard(r, true)).join('');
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
            ${c.rating ? `<span class="crate">★ ${c.rating.avg} <small>(${c.rating.count})</small></span>` : ''}
          </div>
          ${nx ? `<div class="cnext">📅 ${esc(fmtTime(nx.starts_at, zones()[0].tz, true))} <small>${esc(zones()[0].flag || '')}</small></div>` : ''}
          ${done ? `<div class="mini-bar"><i style="width:${pct}%"></i></div>` : ''}
          <div class="course-foot">
            ${priceLabel(c) && state === 'paid' ? `<span class="price">${esc(priceLabel(c))}</span>` : '<span></span>'}
            <span class="go">${done ? t('continue') : t('details')}</span>
          </div>
        </div>
      </button>`;
    }).join('');
    observeReveal();
  }
  $('#topicView').addEventListener('click', (e) => {
    if (e.target.closest('[data-tshare]')) return share(location.origin + '/topic/' + topicSel);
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
  let current = { cat: null, lessons: [], steps: [], groups: [], idx: 0 };
  const stepKey = (st) => (st ? (st.type === 'quiz' ? 'q' + st.quiz.id : String(st.item.id)) : '');
  const stepOpen = (st) => (st.type === 'quiz' ? st.quiz.access : st.item.access);
  const stepDone = (st) => (st.type === 'quiz' ? !!(bestQuiz(st.quiz.id) || {}).passed : watched.has(st.item.id));

  function buildSteps(cat) {
    const lessons = lessonsOf(cat.id);
    const mods = modulesOf(cat.id);
    const qz = quizzesOf(cat.id);
    const ids = new Set(mods.map((m) => m.id));
    const L_ = (l) => ({ type: 'lesson', item: l });
    const Q_ = (q) => ({ type: 'quiz', quiz: q });
    const groups = [];
    const loose = lessons.filter((l) => !ids.has(l.module_id));
    if (loose.length) groups.push({ mod: null, steps: loose.map(L_) });
    mods.forEach((m) => {
      const st = [...lessons.filter((l) => l.module_id === m.id).map(L_), ...qz.filter((q) => q.module_id === m.id).map(Q_)];
      if (st.length) groups.push({ mod: m, steps: st });
    });
    const fin = qz.filter((q) => !ids.has(q.module_id));
    if (fin.length) groups.push({ mod: null, final: true, steps: fin.map(Q_) });
    let n = 0;
    groups.forEach((g) => g.steps.forEach((st) => { if (st.type === 'lesson') st.num = ++n; }));
    return { lessons, groups, steps: groups.flatMap((g) => g.steps) };
  }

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
    if (b.dataset.ctab === 'lessons') history.replaceState(null, '', `#course/${current.cat.slug}/${stepKey(current.steps[current.idx])}`.replace(/\/$/, ''));
    else history.replaceState(null, '', `#course/${current.cat.slug}`);
    setCTab(b.dataset.ctab);
  });

  function firstOpenIdx() {
    const s = current.steps;
    const a = s.findIndex((x) => stepOpen(x) && !stepDone(x));
    if (a >= 0) return a;
    const b = s.findIndex(stepOpen);
    return b >= 0 ? b : 0;
  }
  function openCourse(slug, key) {
    const cat = cats.find((c) => c.slug === slug);
    if (!cat) return;
    const built = buildSteps(cat);
    current = { cat, ...built, idx: 0 };
    const idx = built.steps.findIndex((x) => stepKey(x) === String(key || ''));
    current.idx = idx >= 0 ? idx : firstOpenIdx();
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
    setCTab(key ? 'lessons' : 'overview');
    track('/course/' + cat.slug, cat.id);
  }

  function certBox(c) {
    const ls = current.lessons;
    const qz = quizzesOf(c.id);
    if (c.cert_enabled === false || !(ls.length + qz.length)) return '';
    if (courseState(c) === 'paid') return '';
    const cert = myCert(c.id);
    let body;
    if (cert) body = `<a class="btn primary sm" href="/certificate/${esc(cert.code)}" target="_blank" rel="noopener">${t('cert_view')}</a>`;
    else if (!me) body = `<p class="muted">${t('cert_login')}</p><button class="btn ghost sm" type="button" data-open-login>${t('login')}</button>`;
    else {
      const ld = ls.filter((l) => watched.has(l.id)).length;
      const qd = qz.filter((q) => (bestQuiz(q.id) || {}).passed).length;
      const total = ls.length + qz.length;
      const pct = Math.round(((ld + qd) / total) * 100);
      body = `<div class="mini-bar"><i style="width:${pct}%"></i></div><small class="muted">${t('cert_prog', ld, ls.length, qd, qz.length)}</small>
        <button class="btn ${pct >= 100 ? 'primary' : 'ghost'} sm" type="button" data-cert ${pct >= 100 ? '' : 'disabled'}>${t('cert_get')}</button>`;
    }
    return `<div class="cert-box"><b>🎓 ${t('cert')}</b><p class="muted">${t('cert_sub')}</p>${body}</div>`;
  }

  function renderOverview() {
    const c = current.cat;
    const ls = current.lessons;
    const state = courseState(c);
    const free = ls.filter((l) => l.is_free).length;
    const outcomes = (L(c, 'outcomes') || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const nx = upcoming().find((s) => s.category_id === c.id);
    const cover = safeUrl(c.cover_url);
    const intro = c.intro_link && (ytId(c.intro_link) || driveId(c.intro_link)) ? c.intro_link : '';
    const pending = myOrderFor(c.id);
    const qn = quizzesOf(c.id).length;
    let cta;
    if (state === 'paid') {
      cta = (pending ? `<p class="note-pending">${t('pay_pending')}</p>` : `<button class="btn primary" type="button" data-sub-course="${c.id}">${t('subscribe')}</button>`) +
        (free ? `<button class="btn ghost" type="button" data-go-lessons>${t('watch_free')}</button>` : '') +
        (!me ? `<button class="btn ghost" type="button" data-open-login>${t('have_account')}</button>` : '');
    } else {
      cta = current.steps.length ? `<button class="btn primary" type="button" data-go-lessons>${ls.some((l) => watched.has(l.id)) ? t('continue') : t('start_first')}</button>` : '';
    }
    const ps = pricesOf(c);
    const bp = bestPrice(c);
    const priceHtml = state !== 'paid' ? '' : ps.length
      ? `<div><dt>${t('m_price')}</dt><dd class="price">${esc(fmtMoney(bp))}${ps.length > 1 ? `<small class="alt-prices">${ps.filter((p) => p !== bp).map((p) => esc(fmtMoney(p))).join(' · ')}</small>` : ''}</dd></div>`
      : c.price ? `<div><dt>${t('m_price')}</dt><dd class="price">${esc(c.price)}</dd></div>` : '';
    const revs = reviews.filter((r) => r.category_id === c.id);
    const mine = ((me && me.reviews) || []).find((r) => r.category_id === c.id);
    const canReview = !!me && state !== 'paid';
    $('#overviewPane').innerHTML = `
      <div class="ov-hero" style="--c:${esc(c.color || '#107c41')}" ${intro ? 'data-intro' : ''}>
        ${cover ? `<img src="${esc(cover)}" alt="">` : `<span class="big-ico">${esc(c.icon || '📘')}</span>`}
        ${intro ? `<button type="button" class="intro-play" data-intro-play><span>▶</span>${t('intro')}</button>` : ''}
      </div>
      <div class="ov-body">
        <div class="ov-main">
          ${c.topic_id && tPath(c.topic_id).length ? `<div class="ov-path">${tPath(c.topic_id).map((x) => `<button type="button" data-goto-topic="${x.id}">${esc(x.icon || '📁')} ${esc(L(x, 'name'))}</button>`).join('<span>›</span>')}</div>` : ''}
          ${c.rating ? `<div class="ov-rating"><span class="rev-stars">${stars(c.rating.avg)}</span> <b>${c.rating.avg}</b> <small class="muted">(${c.rating.count})</small></div>` : ''}
          <p class="ov-desc">${esc(L(c, 'desc'))}</p>
          ${outcomes.length ? `<h4>${t('you_learn')}</h4><ul class="outcomes">${outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
          ${current.groups.some((g) => g.mod) ? `<h4>${t('sections')}</h4><ol class="ov-mods">${current.groups.filter((g) => g.mod).map((g) => `<li><b>${esc(L(g.mod, 'title'))}</b><small class="muted">${t('lessons_n', g.steps.filter((x) => x.type === 'lesson').length)}${g.steps.some((x) => x.type === 'quiz') ? ' · 📝 ' + t('quiz') : ''}</small></li>`).join('')}</ol>` : ''}
          <div class="item-actions">${cta}</div>
          <div class="ov-reviews">
            <div class="ov-rev-head"><h4>${t('rev_course')}</h4>${canReview ? `<button class="btn ghost sm" type="button" data-write-review>${mine ? t('rev_edit') : t('rev_mine')}</button>` : ''}</div>
            ${revs.length ? `<div class="reviews-grid small">${revs.slice(0, 6).map((r) => reviewCard(r, false)).join('')}</div>` : `<p class="muted">${t('rev_none')}</p>`}
          </div>
        </div>
        <aside class="ov-side">
          <dl class="meta-grid">
            <div><dt>${t('m_access')}</dt><dd>${state === 'free' ? t('acc_free') : state === 'enrolled' ? t('acc_mine') : t('acc_paid')}</dd></div>
            <div><dt>${t('m_lessons')}</dt><dd>${ls.length || t('soon')}</dd></div>
            ${qn ? `<div><dt>📝 ${t('quiz')}</dt><dd>${qn}</dd></div>` : ''}
            ${state === 'paid' && free ? `<div><dt>${t('m_free')}</dt><dd>${free}</dd></div>` : ''}
            ${L(c, 'level') ? `<div><dt>${t('m_level')}</dt><dd>${esc(L(c, 'level'))}</dd></div>` : ''}
            ${priceHtml}
          </dl>
          ${certBox(c)}
          ${nx ? `<div class="ov-next"><small>📅 ${t('next_session')}</small><b>${esc(L(nx, 'title') || '')}</b>${zones().map((z) => `<span>${esc(tzLabel(z))} · ${esc(fmtTime(nx.starts_at, z.tz, true))}</span>`).join('')}<em>${esc(sessionStatus(nx).text)}</em></div>` : ''}
        </aside>
      </div>`;
  }
  $('#overviewPane').addEventListener('click', async (e) => {
    if (e.target.closest('[data-go-lessons]')) {
      current.idx = firstOpenIdx();
      setCTab('lessons');
    }
    if (e.target.closest('[data-open-login]')) openLogin();
    if (e.target.closest('[data-write-review]')) openReview(current.cat);
    if (e.target.closest('[data-intro-play]')) {
      const hero = $('#overviewPane .ov-hero');
      hero.classList.add('playing');
      hero.innerHTML = embedFor({ link: current.cat.intro_link });
    }
    const cb = e.target.closest('[data-cert]');
    if (cb) {
      cb.disabled = true;
      const r = await fetch('/api/certificates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ category_id: current.cat.id }) }).catch(() => null);
      const d = r ? await r.json().catch(() => ({})) : {};
      if (r && r.ok && d.code) {
        me.certificates = [...(me.certificates || []).filter((x) => x.category_id !== current.cat.id), { code: d.code, category_id: current.cat.id }];
        window.open('/certificate/' + d.code, '_blank', 'noopener');
        renderOverview();
      } else { toast(d.error === 'not_ready' ? t('cert_not_ready') : t('req_err')); cb.disabled = false; }
    }
  });

  function renderProgress() {
    const st = current.steps;
    const doneCount = st.filter(stepDone).length;
    $('#pBar').style.width = st.length ? (doneCount / st.length) * 100 + '%' : '0';
    $('#pProgress').textContent = st.length ? t('progress', doneCount, st.length) : '';
  }

  function lockHtml(cat, bg) {
    return `<div class="lock" style="${bg ? `background-image:url('${esc(bg)}')` : `background:${esc(cat.color)}`}"><div>
      <div class="big">🔒</div><h4>${t('locked_t')}</h4><p>${me ? t('locked_in') : t('locked_s')}</p>
      <div class="lock-actions"><button class="btn light" type="button" data-sub-course="${cat.id}">${t('unlock')}</button>
      ${me ? '' : `<button class="btn outline-light" type="button" data-open-login>${t('login')}</button>`}</div></div></div>`;
  }

  function renderQuiz(q, result) {
    const best = bestQuiz(q.id);
    const head = `<div class="quiz-head"><span class="quiz-ico">📝</span><div><h4>${esc(L(q, 'title') || t('quiz'))}</h4>
      <small class="muted">${t('quiz_n', q.count)} · ${t('quiz_pass', q.pass_pct || 60)}${best ? ' · ' + t('quiz_best', best.score) : ''}</small></div></div>`;
    if (!q.questions) return head;
    const qs = q.questions.map((x, i) => {
      const r = result && result.results[i];
      return `<fieldset class="qq ${r ? (r.ok ? 'ok' : 'bad') : ''}"><legend>${i + 1}. ${esc(x.q)}</legend>
        ${(x.options || []).map((o, j) => `<label class="qopt ${r && j === r.correct ? 'right' : ''} ${r && !r.ok && result.answers[i] === j ? 'wrong' : ''}">
          <input type="radio" name="q${i}" value="${j}" ${result ? 'disabled' : ''} ${result && result.answers[i] === j ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}
        ${r && r.explain ? `<p class="qexp">💡 ${esc(r.explain)}</p>` : ''}</fieldset>`;
    }).join('');
    const banner = result ? `<div class="quiz-result ${result.passed ? 'pass' : 'fail'}">${result.passed ? t('quiz_passed', result.score) : t('quiz_failed', result.score, result.pass_pct || 60)}</div>` : '';
    const foot = result
      ? `<button class="btn ghost" type="button" data-quiz-retry>${t('quiz_retry')}</button>${result.passed && current.idx < current.steps.length - 1 ? `<button class="btn primary" type="button" data-quiz-next>${t('next')}</button>` : ''}`
      : me ? `<button class="btn primary" type="submit">${t('quiz_submit')}</button>`
        : `<p class="muted">${t('quiz_login')}</p><button class="btn primary" type="button" data-open-login>${t('login')}</button>`;
    return `${head}${banner}<form class="quiz-form" data-quiz="${q.id}">${qs}<div class="quiz-foot">${foot}</div><p class="form-msg" data-quiz-msg></p></form>`;
  }

  function renderLesson() {
    const { cat, steps, idx } = current;
    const stage = $('#pStage');
    const st = steps[idx];
    $('#lFile').innerHTML = '';
    stage.classList.toggle('quiz-mode', !!st && st.type === 'quiz' && st.quiz.access);
    if (!st) {
      stage.innerHTML = `<div class="nolesson" style="background:${esc(cat.color)}"><div><div style="font-size:52px">${esc(cat.icon)}</div><h4>${t('no_lessons')}</h4><p>${t('no_lessons_s')}</p><button class="btn light" type="button" data-notify-course>${t('notify_me')}</button></div></div>`;
      $('#lTitle').textContent = '';
      $('#lDesc').textContent = '';
      $('.lesson-nav').classList.add('hidden');
    } else {
      $('.lesson-nav').classList.remove('hidden');
      if (st.type === 'quiz') {
        const q = st.quiz;
        stage.innerHTML = q.access ? `<div class="quiz">${renderQuiz(q)}</div>` : lockHtml(cat, '');
        $('#lTitle').textContent = `📝 ${L(q, 'title') || t('quiz')}`;
        $('#lDesc').textContent = '';
      } else {
        const l = st.item;
        const playable = l.access && embedFor(l);
        if (playable) {
          stage.innerHTML = playable;
          markWatched(l.id);
          countView(l.id);
        } else if (l.access) {
          stage.innerHTML = `<div class="nolesson" style="background:${esc(cat.color)}"><div><div style="font-size:52px">📄</div><h4>${esc(L(l, 'title'))}</h4></div></div>`;
          markWatched(l.id);
        } else stage.innerHTML = lockHtml(cat, thumbOf(l));
        if (l.access && l.has_file && !l.is_video_file) {
          $('#lFile').innerHTML = `<a class="btn ghost sm" href="${fileUrl(l)}" target="_blank" rel="noopener">📎 ${t('attach')}${l.file_name ? ' — ' + esc(l.file_name) : ''}</a>`;
        }
        $('#lTitle').textContent = `${st.num}. ${L(l, 'title')}`;
        $('#lDesc').textContent = L(l, 'desc');
      }
      $('#lPrev').textContent = t('prev');
      $('#lNext').textContent = t('next');
      $('#lPrev').disabled = idx === 0;
      $('#lNext').disabled = idx >= steps.length - 1;
      history.replaceState(null, '', `#course/${cat.slug}/${stepKey(st)}`);
    }
    $('#lCount').textContent = current.lessons.length ? t('lessons_n', current.lessons.length) : '';
    const multi = current.groups.length > 1 || current.groups.some((g) => g.mod);
    let pos = 0;
    $('#lessonList').innerHTML = current.groups.map((g) => {
      const head = multi ? `<li class="lgroup">${g.mod ? esc(L(g.mod, 'title')) : g.final ? '🏁 ' + t('final_quiz') : t('general')}</li>` : '';
      return head + g.steps.map((x) => {
        const n = pos++;
        const done = stepDone(x);
        const open = stepOpen(x);
        const quiz = x.type === 'quiz';
        const title = quiz ? L(x.quiz, 'title') || t('quiz') : L(x.item, 'title');
        const meta = quiz ? t('quiz_n', x.quiz.count) : `${x.item.duration ? esc(x.item.duration) : ''}${x.item.is_free && courseState(cat) === 'paid' ? ` · ${t('free')}` : ''}`;
        return `<li><button type="button" data-lesson="${n}" class="${n === idx ? 'on' : ''} ${done ? 'done' : ''} ${open ? '' : 'locked'} ${quiz ? 'is-quiz' : ''}">
          <span class="num">${done ? '✓' : !open ? '🔒' : quiz ? '📝' : x.num}</span>
          <span class="lt">${esc(title)}</span>
          <span class="lm">${meta}</span>
        </button></li>`;
      }).join('');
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
  $('#pStage').addEventListener('submit', async (e) => {
    const f = e.target.closest('[data-quiz]');
    if (!f) return;
    e.preventDefault();
    const st = current.steps[current.idx];
    if (!st || st.type !== 'quiz') return;
    const q = st.quiz;
    const answers = q.questions.map((_, i) => { const v = f.querySelector(`input[name=q${i}]:checked`); return v ? Number(v.value) : null; });
    const msg = f.querySelector('[data-quiz-msg]');
    if (answers.some((a) => a === null)) { msg.textContent = t('quiz_answer_all'); msg.className = 'form-msg err'; return; }
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      const r = await fetch(`/api/quizzes/${q.id}/submit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) });
      const d = await r.json().catch(() => ({}));
      if (r.status === 401) { btn.disabled = false; return openLogin(); }
      if (!r.ok) throw new Error();
      me.quizzes = me.quizzes || {};
      const old = me.quizzes[q.id];
      me.quizzes[q.id] = { score: Math.max(d.score, old ? old.score : 0), passed: d.passed || !!(old && old.passed) };
      $('#pStage .quiz').innerHTML = renderQuiz(q, { ...d, answers });
      renderProgressAndList();
      $('.player-main').scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      msg.textContent = t('req_err'); msg.className = 'form-msg err';
      btn.disabled = false;
    }
  });
  function renderProgressAndList() {
    const stage = $('#pStage');
    const keep = stage.innerHTML;
    renderLesson();
    stage.innerHTML = keep;
  }
  $('#pStage').addEventListener('click', (e) => {
    if (e.target.closest('[data-quiz-retry]')) renderLesson();
    if (e.target.closest('[data-quiz-next]')) { current.idx++; renderLesson(); }
    if (e.target.closest('[data-notify-course]')) openRequest({ category: current.cat, kind: 'course' });
  });
  $('#lPrev').addEventListener('click', () => { if (current.idx > 0) { current.idx--; renderLesson(); } });
  $('#lNext').addEventListener('click', () => { if (current.idx < current.steps.length - 1) { current.idx++; renderLesson(); } });
  $('#pEnroll').addEventListener('click', () => openCheckout(current.cat));
  $('#pShare').addEventListener('click', () => share(location.origin + '/course/' + current.cat.slug));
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
  const STACK = ['#reqModal', '#loginModal', '#payModal', '#reviewModal'];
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
      if (/^#(course|template|me|reset|login|signup)\b/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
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
    if ((m = h.match(/^course\/([\w-]+)(?:\/(q?\d+))?$/))) openCourse(m[1], m[2]);
    else if ((m = h.match(/^template\/(\d+)$/))) openTemplate(m[1]);
    else if (h === 'login') openLogin();
    else if (h === 'signup') openLogin('register');
    else if ((m = h.match(/^reset\/([\w-]{20,})$/))) openLogin('reset', { token: m[1] });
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
  // login / sign-up / forgot / reset in one modal
  let authMode = 'login', authOpts = {};
  function setAuth(mode) {
    authMode = mode;
    $$('#authTabs [data-auth]').forEach((b) => b.classList.toggle('on', b.dataset.auth === mode));
    $('#authTabs').classList.toggle('hidden', mode === 'forgot' || mode === 'reset' || profile.allow_signup === false);
    $$('#loginModal [data-pane-auth]').forEach((f) => f.classList.toggle('hidden', f.dataset.paneAuth !== mode));
    $('#authTitle').textContent = { login: t('login_title'), register: t('reg_title'), forgot: t('forgot_title'), reset: t('reset_title') }[mode];
    $('#authSub').textContent = authOpts.note || { login: t('login_sub2'), register: t('reg_sub'), forgot: '', reset: t('reset_sub') }[mode];
    $$('#loginModal .form-msg').forEach((m) => { m.textContent = ''; m.className = 'form-msg'; });
    const f = $(`#loginModal [data-pane-auth=${mode}]`);
    setTimeout(() => { const i = f && f.querySelector('input:not(.hp)'); if (i) i.focus(); }, 60);
  }
  function openLogin(mode = 'login', opts = {}) {
    if (typeof mode !== 'string') mode = 'login';
    if (mode === 'register' && profile.allow_signup === false) mode = 'login';
    authOpts = opts || {};
    $$('#loginModal form').forEach((f) => f.reset());
    showModal('#loginModal');
    setAuth(mode);
  }
  $('#loginBtn').addEventListener('click', () => openLogin());
  $('#loginModal').addEventListener('click', (e) => {
    const a = e.target.closest('[data-auth]');
    if (a) setAuth(a.dataset.auth);
    const eye = e.target.closest('[data-eye]');
    if (eye) { const i = eye.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; }
  });
  async function afterAuth(data, msgText) {
    me = data && data.id ? data : await fetch('/api/me', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (me) { (me.progress || []).forEach((id) => watched.add(id)); store.set('watched', [...watched]); }
    closeModal($('#loginModal'));
    toast(msgText || t('welcome', ((me && me.name) || '').split(' ')[0]));
    await reloadContent();
    const next = authOpts.then;
    authOpts = {};
    if (typeof next === 'function') next();
  }
  async function postJson(url, body) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({}));
    return { r, data };
  }
  function formBusy(f, on) { const b = f.querySelector('button[type=submit]'); if (b) b.disabled = on; }
  function formMsg(id, text, ok) { const m = $(id); m.textContent = text; m.className = 'form-msg ' + (ok ? 'ok' : 'err'); }
  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    formBusy(f, true);
    try {
      const { r, data } = await postJson('/api/auth/login', { username: f.username.value.trim(), password: f.password.value });
      if (r.status === 429) throw new Error(t('req_many'));
      if (!r.ok) throw new Error(data.error === 'inactive' ? t('inactive') : t('bad_login'));
      await afterAuth(data);
    } catch (err) { formMsg('#loginMsg', err.message); } finally { formBusy(f, false); }
  });
  $('#registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const body = Object.fromEntries(new FormData(f));
    if (body.name.trim().length < 3) return formMsg('#registerMsg', errOf('reg_err', 'name'));
    if (!/^[+\d\s\-()]{7,30}$/.test(body.phone.trim())) return formMsg('#registerMsg', errOf('reg_err', 'phone'));
    formBusy(f, true);
    try {
      const { r, data } = await postJson('/api/auth/register', body);
      if (r.status === 429) throw new Error(t('req_many'));
      if (!r.ok) throw new Error(errOf('reg_err', data.error));
      await afterAuth(null, t('reg_ok', data.username || ''));
    } catch (err) { formMsg('#registerMsg', err.message); } finally { formBusy(f, false); }
  });
  $('#forgotForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    formBusy(f, true);
    try {
      const { r, data } = await postJson('/api/auth/forgot', { login: f.login.value.trim() });
      if (r.status === 429) throw new Error(t('req_many'));
      if (!r.ok) throw new Error(t('req_err'));
      formMsg('#forgotMsg', data.via === 'email' ? t('forgot_email') : t('forgot_admin'), true);
      f.reset();
    } catch (err) { formMsg('#forgotMsg', err.message); } finally { formBusy(f, false); }
  });
  $('#resetForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.password.value.length < 6) return formMsg('#resetMsg', t('pw_short'));
    formBusy(f, true);
    try {
      const { r, data } = await postJson('/api/auth/reset', { token: authOpts.token || '', password: f.password.value });
      if (!r.ok) throw new Error(data.error === 'expired' ? t('reset_expired') : t('req_err'));
      history.replaceState(null, '', location.pathname + location.search);
      await afterAuth(null, t('reset_ok'));
    } catch (err) { formMsg('#resetMsg', err.message); } finally { formBusy(f, false); }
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
    const certs = me.certificates || [];
    $('#myCertsWrap').classList.toggle('hidden', !certs.length);
    $('#myCerts').innerHTML = certs.map((x) => {
      const c = catById(x.category_id);
      return `<a class="my-row" href="/certificate/${esc(x.code)}" target="_blank" rel="noopener"><span>🎓</span><b>${esc(c ? L(c, 'name') : x.course_name || '')}</b><small dir="ltr">${esc(x.code)}</small></a>`;
    }).join('');
    const ords = me.orders || [];
    $('#myOrdersWrap').classList.toggle('hidden', !ords.length);
    $('#myOrders').innerHTML = ords.map((o) => {
      const c = catById(o.category_id);
      return `<div class="my-row"><span>💳</span><b>${esc(c ? L(c, 'name') : o.course_name || '')}</b>
        <small>${esc(fmtMoney(o))} · ${esc(fmtDate(o.created_at, zones()[0].tz, { day: 'numeric', month: 'short' }))}</small>
        <span class="ost ${esc(o.status)}">${t('st_' + o.status)}</span>${o.admin_note ? `<small class="muted">${esc(o.admin_note)}</small>` : ''}</div>`;
    }).join('');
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
    f.kind.value = ctx.kind === 'consult' ? 'consult' : '';
    if (me) f.name.value = me.name || '';
    $('#reqFor').textContent = ctx.kind === 'consult' ? '💼 ' + t('consult_btn') : [ctx.category && L(ctx.category, 'name'), ctx.item && L(ctx.item, 'title')].filter(Boolean).join(' — ');
    $('#reqMsg').textContent = '';
    $('#reqMsg').className = 'form-msg';
    const qs = ctx.kind === 'course' ? t('q_course') : ctx.kind === 'template' ? t('q_template') : ctx.kind === 'consult' ? t('consult_q') : t('q_general');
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

  // ======================= checkout: transfer + receipt =======================
  let pay = { cat: null, cur: null, method: null };
  function openCheckout(cat) {
    if (!cat) return;
    const ps = pricesOf(cat);
    const methods = (profile.payment_methods || []).filter((m) => m && (m.name_ar || m.name_en));
    if (!ps.length || !methods.length) return openRequest({ category: cat, kind: 'course' });
    if (!me) return openLogin(profile.allow_signup === false ? 'login' : 'register', { note: t('pay_need_login'), then: () => openCheckout(catById(cat.id)) });
    if (cat.enrolled) return;
    const h = homeCur();
    pay = { cat, cur: (ps.find((p) => p.currency === h) || ps[0]).currency, method: null };
    renderPay();
    showModal('#payModal');
  }
  function renderPay() {
    const { cat } = pay;
    const ps = pricesOf(cat);
    const methods = (profile.payment_methods || []).filter((m) => m && (m.name_ar || m.name_en) && (!m.currencies || !m.currencies.length || m.currencies.includes(pay.cur)));
    if (!methods.some((m) => m.id === pay.method)) pay.method = methods.length === 1 ? methods[0].id : null;
    const price = ps.find((p) => p.currency === pay.cur);
    const m = methods.find((x) => x.id === pay.method);
    const pending = myOrderFor(cat.id);
    const wa = String(profile.whatsapp || '').replace(/[^\d]/g, '');
    $('#payBody').innerHTML = `
      <div class="pay-head"><span class="course-ico" style="background:${esc(cat.color || 'var(--accent)')}">${esc(cat.icon || '📘')}</span>
        <div><h3>${t('pay_title')}</h3><b>${esc(L(cat, 'name'))}</b></div></div>
      ${pending ? `<p class="note-pending">${t('pay_pending')}</p>` : `
      <p class="muted">${t('pay_sub')}</p>
      <h5 class="pay-h">1 · ${t('pay_currency')}</h5>
      <div class="chips">${ps.map((p) => `<button type="button" class="chip ${p.currency === pay.cur ? 'active' : ''}" data-cur="${esc(p.currency)}">${esc(fmtMoney(p))}</button>`).join('')}</div>
      <h5 class="pay-h">2 · ${t('pay_method')}</h5>
      <div class="pay-methods">${methods.map((x) => `<button type="button" class="pm ${x.id === pay.method ? 'on' : ''}" data-pm="${esc(x.id)}"><span>${esc(x.icon || '💳')}</span>${esc(L(x, 'name'))}</button>`).join('') || `<p class="muted">—</p>`}</div>
      ${m ? `<div class="pay-details"><div class="pd-amount">${t('amount')}: <b>${esc(fmtMoney(price))}</b></div>
        <pre>${esc(L(m, 'details'))}</pre>
        <button type="button" class="btn ghost sm" data-copy-details>📋 ${t('pay_copy')}</button></div>
      <h5 class="pay-h">3 · ${t('pay_receipt')}</h5>
      <form id="payForm">
        <input type="file" name="receipt" accept="image/*,application/pdf" required />
        <label><span>${t('pay_ref')}</span><input name="reference" maxlength="120" dir="auto" /></label>
        <label><span>${t('pay_note')}</span><input name="note" maxlength="500" /></label>
        <button class="btn primary full" type="submit">${t('pay_send')}</button>
        <p class="form-msg" id="payMsg"></p>
      </form>` : ''}`}
      ${wa ? `<p class="pay-alt"><a href="https://wa.me/${wa}?text=${encodeURIComponent((lang === 'ar' ? 'عايز أشترك في كورس: ' : 'I want to subscribe to: ') + L(cat, 'name'))}" target="_blank" rel="noopener">${t('pay_or_contact')}</a></p>` : ''}`;
  }
  $('#payBody').addEventListener('click', (e) => {
    const c = e.target.closest('[data-cur]');
    if (c) { pay.cur = c.dataset.cur; store.set('cur', pay.cur); renderPay(); }
    const m = e.target.closest('[data-pm]');
    if (m) { pay.method = m.dataset.pm; renderPay(); }
    if (e.target.closest('[data-copy-details]')) {
      navigator.clipboard.writeText($('#payBody pre').textContent).then(() => toast(t('copied'))).catch(() => {});
    }
  });
  $('#payBody').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const file = f.receipt.files[0];
    if (!file) return formMsg('#payMsg', errOf('pay_err', 'receipt'));
    if (file.size > 8 * 1024 * 1024) return formMsg('#payMsg', errOf('pay_err', 'big'));
    const fd = new FormData();
    fd.append('receipt', file);
    fd.append('category_id', pay.cat.id);
    fd.append('currency', pay.cur);
    fd.append('method', pay.method);
    fd.append('reference', f.reference.value.trim());
    fd.append('note', f.note.value.trim());
    formBusy(f, true);
    try {
      const r = await fetch('/api/orders', { method: 'POST', body: fd });
      const d = await r.json().catch(() => ({}));
      if (r.status === 429) throw new Error(t('req_many'));
      if (!r.ok) throw new Error(errOf('pay_err', d.error));
      me.orders = [{ id: d.order && d.order.id, category_id: pay.cat.id, currency: pay.cur, amount: (pricesOf(pay.cat).find((p) => p.currency === pay.cur) || {}).amount, status: 'pending', created_at: new Date().toISOString() }, ...(me.orders || [])];
      $('#payBody').innerHTML = `<div class="pay-done"><div class="big">✅</div><h3>${t('pay_ok')}</h3></div>`;
      if (current.cat && current.cat.id === pay.cat.id) renderOverview();
    } catch (err) { formMsg('#payMsg', err.message); formBusy(f, false); }
  });

  // ======================= reviews =======================
  let revRating = 0;
  function paintStars() {
    $('#starsInput').innerHTML = [1, 2, 3, 4, 5].map((n) => `<button type="button" data-star="${n}" class="${n <= revRating ? 'on' : ''}" aria-label="${n}">★</button>`).join('');
  }
  function openReview(cat) {
    if (!me) return openLogin('login', { then: () => openReview(catById(cat.id)) });
    const f = $('#reviewForm');
    f.reset();
    const mine = (me.reviews || []).find((r) => r.category_id === cat.id);
    f.category_id.value = cat.id;
    f.name.value = me.name || '';
    f.body.value = mine ? mine.body || '' : '';
    revRating = mine ? mine.rating : 0;
    paintStars();
    $('#revFor').textContent = L(cat, 'name');
    $('#reviewMsg').textContent = '';
    showModal('#reviewModal');
  }
  $('#starsInput').addEventListener('click', (e) => { const b = e.target.closest('[data-star]'); if (b) { revRating = Number(b.dataset.star); paintStars(); } });
  $('#reviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    if (!revRating) return formMsg('#reviewMsg', t('rev_pick'));
    formBusy(f, true);
    try {
      const body = { category_id: Number(f.category_id.value), rating: revRating, name: f.name.value.trim(), body: f.body.value.trim() };
      const { r } = await postJson('/api/reviews', body);
      if (r.status === 429) throw new Error(t('req_many'));
      if (!r.ok) throw new Error(t('req_err'));
      me.reviews = [...(me.reviews || []).filter((x) => x.category_id !== body.category_id), { ...body, approved: false }];
      formMsg('#reviewMsg', t('rev_ok'), true);
      setTimeout(() => closeModal($('#reviewModal')), 1800);
    } catch (err) { formMsg('#reviewMsg', err.message); } finally { formBusy(f, false); }
  });

  // ======================= visit stats =======================
  const vid = store.get('vid', null) || (() => { const v = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set('vid', v); return v; })();
  const tracked = new Set();
  function track(path, courseId) {
    if (tracked.has(path)) return;
    tracked.add(path);
    try {
      const body = JSON.stringify({ path, course_id: courseId || null, tz: myTz, ref: document.referrer || '', vid });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
      else fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
    } catch {}
  }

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
    ['courses', 'schedule', 'templates', 'about', 'works', 'contact'].forEach((id) => $('#' + id) && navObs.observe($('#' + id)));
  }
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    $('#scrollBar').style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + '%';
    $('#toTop').classList.toggle('show', h.scrollTop > 700);
  }, { passive: true });
  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ======================= install as app (PWA) =======================
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let installEvt = null;
  const installBtn = $('#installBtn');
  if (!isStandalone() && isIOS) installBtn.classList.remove('hidden');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installEvt = e;
    if (!isStandalone()) installBtn.classList.remove('hidden');
  });
  installBtn.addEventListener('click', async () => {
    if (installEvt) {
      installEvt.prompt();
      const choice = await installEvt.userChoice.catch(() => null);
      if (choice && choice.outcome === 'accepted') installBtn.classList.add('hidden');
      installEvt = null;
    } else if (isIOS) {
      showModal('#iosModal');
    }
  });
  window.addEventListener('appinstalled', () => { installBtn.classList.add('hidden'); toast(t('installed')); });
  if (isStandalone()) document.documentElement.classList.add('is-app');
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }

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
    renderTimeline();
    renderWorks();
    renderReviews();
    observeReveal();
  }
  async function reloadContent() {
    const data = await fetch('/api/content', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : {})).catch(() => {
      toast(lang === 'ar' ? '📡 مفيش إنترنت — اتأكد من الاتصال وجرّب تاني' : '📡 You are offline — check your connection');
      return {};
    });
    profile = data.profile || {};
    topics = data.topics || [];
    cats = data.categories || [];
    items = data.items || [];
    sessions = data.sessions || [];
    modules = data.modules || [];
    quizzes = data.quizzes || [];
    reviews = data.reviews || [];
    projects = data.projects || [];
    renderAll();
    refreshOpen();
  }
  // After login/logout, re-render whatever course or template is open so access updates immediately.
  function refreshOpen() {
    if (!$('#courseModal').classList.contains('hidden') && current.cat) {
      const tab = ($('#cTabs .on') || {}).dataset ? $('#cTabs .on').dataset.ctab : 'overview';
      const step = current.steps[current.idx];
      if (!cats.some((c) => c.slug === current.cat.slug)) return closeModal($('#courseModal'));
      openCourse(current.cat.slug, tab === 'lessons' && step ? stepKey(step) : undefined);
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
    track(location.pathname === '/' ? '/' + (location.hash.match(/^#topic\/\d+/) ? location.hash.slice(1) : '') : location.pathname);
  });
})();
