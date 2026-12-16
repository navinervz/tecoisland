/* TECO — bilingual layer (FA ⇄ EN)
   The app is authored in Persian. When the language is set to English this
   layer translates every rendered text node, attribute and generated string
   through the dictionary below, then flips the document to LTR. */
(function () {
  'use strict';

  const DICT = {
    /* ---------- nav / shell ---------- */
    'به تکو بگویید چه نیاز دارید.': 'Tell TECO what you need.',
    'تکو — دستیار هوشمند': 'TECO — AI Assistant',
    'ورود / ثبت‌نام': 'Sign in / Sign up',
    'آخرین اخبار تکو': 'Latest from TECO',
    'وضعیت سیستم': 'System Status',
    'بار ایجنت‌ها': 'Agent Load',
    'ساخته‌شده با تکو ✨': 'Built with TECO ✨',
    'مشاهده همه': 'View all',
    'شروع دوباره ↺': 'Start over ↺',
    'در حال آماده‌سازی طبقه ایجنت‌ها…': 'Preparing the agent floor…',
    'تکو در حال پردازش:': 'TECO is processing:',
    '✅ تکمیل شد:': '✅ Completed:',
    'مرحله': 'Step',
    'نسل جدید پذیرش هوشمند تکو فعال شد؛ درخواست شما مستقیم به ارکستراتور مرکزی ارسال می‌شود.':
      'The new TECO smart intake is live — your request goes straight to the central orchestrator.',
    'سایت‌ساز هوشمند تکو حالا از ویرایش سکشن‌به‌سکشن با دستور متنی پشتیبانی می‌کند.':
      'TECO SiteGen now supports section-by-section editing through plain text commands.',
    'زنجیره وابستگی ایجنت‌ها بهینه شد؛ تولید موازی تا ۴۰٪ سریع‌تر از قبل.':
      'The agent dependency chain was optimised — parallel builds are up to 40% faster.',

    /* ---------- chat ---------- */
    'مثلاً: برای کافه‌ام یک سایت دوزبانه با رزرو آنلاین می‌خواهم…':
      'e.g. I want a bilingual site for my café with online booking…',
    'پیوست عکس یا فایل': 'Attach an image or file',
    'ورودی صوتی': 'Voice input',
    'ارسال': 'Send',
    '📎 فایل یا عکس را اینجا رها کنید': '📎 Drop your file or image here',
    'شما': 'You',
    'این تصویر را ببین': 'Take a look at this image',
    '☕ سایت کافه': '☕ Café website',
    '🛒 فروشگاه اینترنتی': '🛒 Online store',
    '💼 سایت شرکتی': '💼 Corporate website',
    '🖼️ مثل این عکس بساز': '🖼️ Build it like this image',
    'می‌خواهم سایتی شبیه تصویری که پیوست می‌کنم': 'I want a site that looks like the image I attach',
    'تصویر مرجع را دریافت کردم و پالت رنگ آن را استخراج کردم 👌':
      'Got your reference image and pulled its colour palette 👌',
    'سایت شما با همین حال‌وهوا ساخته می‌شود.': 'Your site will be built in exactly that mood.',
    'عالی! پس یک سایت': 'Great — so a',
    'می‌خواهید. برای اینکه دقیق بسازیم، سایت دوزبانه باشد یا تک‌زبانه؟':
      'website. To get it right: bilingual or single-language?',
    'متوجه شدم 👌 سایت شما دوزبانه (فارسی/انگلیسی) باشد یا فقط فارسی؟':
      'Got it 👌 Should your site be bilingual (Persian/English) or Persian only?',
    'دوزبانه فارسی/انگلیسی': 'Bilingual Persian/English',
    'فقط فارسی': 'Persian only',
    'فقط انگلیسی': 'English only',
    'ثبت شد ✓ حالا سبک بصری را انتخاب کنید — کدام به کسب‌وکار شما نزدیک‌تر است؟':
      'Noted ✓ Now pick a visual style — which one fits your business best?',
    'مدرن و مینیمال': 'Modern & minimal',
    'لوکس و تیره': 'Luxury & dark',
    'گرم و صمیمی': 'Warm & friendly',
    'شرکتی و رسمی': 'Corporate & formal',
    'سلیقه‌تان را می‌پسندم ✨ چه بخش‌هایی لازم دارید؟ (می‌توانید چند مورد را بزنید)':
      'Love your taste ✨ Which sections do you need? (pick as many as you like)',
    'رزرو / نوبت‌دهی': 'Booking / appointments',
    'فروشگاه و پرداخت': 'Store & payments',
    'گالری تصاویر': 'Image gallery',
    'وبلاگ': 'Blog',
    'فرم تماس': 'Contact form',
    '✅ همین کافیست — بساز': '✅ That is enough — build it',
    'اضافه شد ✓ حالا سایت شما': 'Added ✓ Your site now has',
    'بخش دارد.': 'sections.',
    'چیز دیگری هم لازم دارید یا شروع کنم؟': 'Anything else, or shall I start?',
    'چندزبانه بیشتر': 'More languages',
    '🚀 شروع ساخت سایت': '🚀 Start building',
    'بدون افزونه': 'no extras',
    'عالی! خلاصه سفارش شما:': 'Great! Here is your brief:',
    'با الهام از تصویر مرجع شما 🖼️': 'Inspired by your reference image 🖼️',
    'تیم ایجنت‌های تکو همین حالا شروع می‌کنند — روی جزیره تماشا کنید 🚀':
      'The TECO agent team is starting now — watch them on the island 🚀',

    /* ---------- edit mode ---------- */
    'سایت شما آماده شد! 🎉 حالا می‌توانیم با هم رویش کار کنیم —':
      'Your site is ready! 🎉 Now we can work on it together —',
    'بگویید چه تغییری می‌خواهید و من همان‌جا اعمال می‌کنم.':
      'tell me what to change and I will apply it right away.',
    '🎨 رنگ‌ها را عوض کن': '🎨 Change the colours',
    '🌗 تم روشن/تیره': '🌗 Light / dark theme',
    '➕ افزودن بخش': '➕ Add a section',
    '✏️ تغییر متن اصلی': '✏️ Edit the main text',
    '👁 نمایش پیش‌نمایش': '👁 Show preview',
    '🔁 پروژه جدید': '🔁 New project',
    'بفرمایید — پیش‌نمایش زنده باز شد 👁': 'Here you go — live preview is open 👁',
    'باشه! بریم سراغ یک پروژه تازه 🚀': 'Sure! Let us start a fresh project 🚀',
    'برگشتیم به گفتگو 👋 چه تغییری روی سایت اعمال کنم؟':
      'We are back in the chat 👋 What should I change on the site?',
    'کدام رنگ‌بندی را دوست دارید؟': 'Which colour scheme do you like?',
    'رنگ‌بندی به': 'Colour scheme changed to',
    'تغییر کرد ✓': '✓',
    'پیش‌نمایش به‌روز شد.': 'Preview updated.',
    'پیش‌نمایش تازه آماده است.': 'A fresh preview is ready.',
    'کدام حالت را می‌پسندید؟': 'Which mode do you prefer?',
    'تم روشن': 'Light theme',
    'تم تیره': 'Dark theme',
    'تم به حالت <b>روشن</b> تغییر کرد ☀️ پیش‌نمایش به‌روز شد.':
      'Theme switched to <b>light</b> ☀️ Preview updated.',
    'تم به حالت <b>تیره</b> تغییر کرد 🌙 پیش‌نمایش به‌روز شد.':
      'Theme switched to <b>dark</b> 🌙 Preview updated.',
    'کدام بخش را اضافه کنم؟': 'Which section should I add?',
    'اضافه شد ✓': 'Added ✓',
    'حذف شد ✓': 'Removed ✓',
    'بخشی برای حذف باقی نمانده است.': 'There are no sections left to remove.',
    'متن جدید را بنویسید تا در بخش اصلی سایت قرار دهم ✏️':
      'Write the new text and I will put it in the hero section ✏️',
    'متن اصلی سایت به‌روز شد ✓': 'The main site text has been updated ✓',
    'پالت این تصویر روی سایت اعمال شد 🎨 پیش‌نمایش به‌روز شد.':
      'This image palette has been applied 🎨 Preview updated.',
    'پنجره دیپلوی را باز کردم 🚀': 'I opened the deploy window 🚀',
    'پنجره گیت‌هاب باز شد 🐙': 'GitHub window opened 🐙',
    'فایل پروژه دانلود شد ⬇️': 'Project file downloaded ⬇️',
    'نظرات مشتریان': 'Testimonials',
    'سوالات متداول': 'FAQ',
    'قیمت‌گذاری': 'Pricing',
    'نقشه و آدرس': 'Map & address',
    'درباره ما': 'About us',

    /* ---------- storyline toasts ---------- */
    '🔵 ارکستراتور تکو در حال تحلیل درخواست است…': '🔵 The TECO orchestrator is analysing your request…',
    '📋 PRD آماده شد — توزیع تسک‌ها در زنجیره ایجنت‌ها': '📋 PRD ready — distributing tasks across the agent chain',
    '🎨 Frontend Artisan و ⚙️ Backend Architect به‌صورت موازی شروع کردند':
      '🎨 Frontend Artisan and ⚙️ Backend Architect started in parallel',
    '🔄 همگام‌سازی کامپوننت‌ها بین Frontend و Backend': '🔄 Syncing components between Frontend and Backend',
    '🔍 SEO Surgeon و 📊 Data Analyst: ساختار دوزبانه و اسکیما':
      '🔍 SEO Surgeon and 📊 Data Analyst: bilingual structure and schema',
    '🚀 DevOps Engineer: دیپلوی روی Vercel…': '🚀 DevOps Engineer: deploying to Vercel…',
    '🧪 QA Sentinel: تست‌های ریسپانسیو، RTL و a11y…': '🧪 QA Sentinel: responsive, RTL and a11y tests…',
    '🔄 ایجنت‌ها همچنان در حال کار روی پروژه شما هستند…': '🔄 The agents are still working on your project…',
    '🎨 Frontend Artisan در حال پرداخت جزییات رابط…': '🎨 Frontend Artisan is polishing interface details…',
    '🧪 QA Sentinel تست‌های بیشتری اجرا می‌کند…': '🧪 QA Sentinel is running more tests…',
    '⚙️ Backend Architect در حال بهینه‌سازی APIها…': '⚙️ Backend Architect is optimising the APIs…',
    '✅ سایت شما آماده است! برای مشاهده و انتشار، پیش‌نمایش را ببینید.':
      '✅ Your site is ready! Open the preview to view and publish it.',

    /* ---------- preview ---------- */
    '🖥️ پیش‌نمایش سایت شما — زنده': '🖥️ Your site preview — live',
    'پیش‌نمایش سایت': 'Site preview',
    'دسکتاپ': 'Desktop',
    'تبلت': 'Tablet',
    'موبایل': 'Mobile',
    'بارگذاری مجدد': 'Reload',
    'باز کردن در تب جدید': 'Open in a new tab',
    '🚀 دیپلوی روی Vercel': '🚀 Deploy to Vercel',
    '🐙 ارسال به GitHub': '🐙 Push to GitHub',
    '⬇️ دانلود پروژه': '⬇️ Download project',
    '💾 ذخیره در پروژه‌های من': '💾 Save to my projects',
    '📘 آموزش دیپلوی': '📘 Deploy guide',
    'خروجی:': 'Output:',
    'HTML مستقل': 'Standalone HTML',
    '↻ پیش‌نمایش بارگذاری مجدد شد': '↻ Preview reloaded',
    '⚠️ مرورگر پنجره جدید را مسدود کرد': '⚠️ The browser blocked the new window',
    '⬇️ پروژه دانلود شد — teco-site.html': '⬇️ Project downloaded — teco-site.html',

    /* ---------- nav pages ---------- */
    'خدمات تکو': 'TECO Services',
    'هر پروژه در تکو توسط زنجیره‌ای از ایجنت‌های متخصص، به‌صورت موازی و خودکار تولید می‌شود.':
      'Every TECO project is produced automatically and in parallel by a chain of specialist agents.',
    'سایت‌ساز هوشمند SiteGen': 'SiteGen — smart website builder',
    'کسب‌وکارت را توصیف کن؛ سایت کامل دوزبانه FA/EN با دیزاین لوکس در چند دقیقه تولید می‌شود و هر سکشن با دستور متنی قابل ویرایش است.':
      'Describe your business and a full bilingual FA/EN site with a premium design is produced in minutes — every section editable by plain text.',
    'دیزاین و برندینگ': 'Design & branding',
    'هویت بصری، پالت رنگ، تایپوگرافی و UI لوکس (Liquid Glass، Bento Grid، میکرواینتراکشن) توسط Frontend Artisan و Copy Strategist.':
      'Visual identity, colour palette, typography and premium UI (Liquid Glass, Bento Grid, micro-interactions) by Frontend Artisan and Copy Strategist.',
    'سئو تکنیکال': 'Technical SEO',
    'Schema.org، hreflang دوزبانه، Core Web Vitals و ساختار محتوایی که از روز اول رتبه می‌گیرد — توسط SEO Surgeon.':
      'Schema.org, bilingual hreflang, Core Web Vitals and a content structure that ranks from day one — by SEO Surgeon.',
    'دیپلوی و نگهداری': 'Deployment & maintenance',
    'استقرار خودکار روی Vercel با CI/CD، مانیتورینگ و تست‌های خودکار ریسپانسیو/RTL/a11y توسط DevOps و QA Sentinel.':
      'Automatic Vercel deployment with CI/CD, monitoring and automated responsive/RTL/a11y tests by DevOps and QA Sentinel.',
    'پذیرش هوشمند تکو، نقطه ورود شماست. کافیست در چت بگویید چه می‌خواهید —':
      'TECO smart intake is your entry point. Just say what you want in the chat —',
    'ارکستراتور مرکزی': 'the central orchestrator',
    'درخواست را تحلیل می‌کند، PRD می‌سازد و تسک‌ها را بین ایجنت‌ها توزیع می‌کند.':
      'analyses the request, writes a PRD and distributes tasks across the agents.',
    'کل فرایند را به‌صورت زنده روی جزیره می‌بینید: از تحلیل تا تحویل، معمولاً کمتر از یک دقیقه.':
      'You watch the whole process live on the island: from analysis to delivery, usually under a minute.',
    '💬 شروع گفتگو با تکو': '💬 Start chatting with TECO',
    'درباره تکو': 'About TECO',
    'اولین آژانس دیجیتال کاملاً مبتنی بر هوش مصنوعی است؛ جایی که تمام کارمندان، ایجنت‌های تخصصی AI هستند که ۲۴/۷ روی جزیره ایجنتیک کار می‌کنند.':
      'is the first fully AI-native digital agency, where every employee is a specialist AI agent working 24/7 on the Agentic Island.',
    'هر ایجنت یک متخصص مستقل با استانداردهای کیفی سخت‌گیرانه است و ارکستراتور مرکزی، زنجیره وابستگی بین آن‌ها را مدیریت می‌کند.':
      'Each agent is an independent specialist held to strict quality standards, and the central orchestrator manages the dependency chain between them.',
    'تماس با تکو': 'Contact TECO',
    'برای پروژه‌های سازمانی یا همکاری، پیام بگذارید — ارکستراتور در کمتر از یک روز کاری پاسخ می‌دهد.':
      'For enterprise projects or partnerships, leave a message — the orchestrator replies within one business day.',
    'نام شما': 'Your name',
    'پروژه‌تان را توصیف کنید…': 'Describe your project…',
    'ارسال پیام ➤': 'Send message ➤',
    '✅ پیام شما ثبت شد — تکو به‌زودی پاسخ می‌دهد.': '✅ Your message was received — TECO will reply shortly.',
    'نمونه‌کارهای تکو — سایت‌های ساخته‌شده': 'TECO portfolio — sites we built',
    'این سایت‌ها توسط ایجنت‌های تکو تولید شده و با رضایت مالکانشان عمومی شده‌اند.':
      'These sites were produced by TECO agents and made public with their owners’ consent.',
    '🔍 مشاهده دمو': '🔍 View demo',
    'بازدید': 'Visit',
    '🔍 دموی این سایت به‌زودی در دسترس است': '🔍 A demo of this site is coming soon',
    '🔍 دموی ': '🔍 The demo for ',
    ' به‌زودی در دسترس است': ' is coming soon',
    ' دانلود شد': ' downloaded',

    /* ---------- showcase data ---------- */
    'کافه و رستوران': 'Café & restaurant',
    'باشگاه ورزشی': 'Fitness club',
    'مزون و فشن': 'Fashion atelier',
    'استارتاپ SaaS': 'SaaS startup',
    'گردشگری': 'Travel',
    'کلینیک پزشکی': 'Medical clinic',
    'فروشگاه اینترنتی': 'Online store',
    'شرکتی / SaaS': 'Corporate / SaaS',
    'پورتفولیو شخصی': 'Personal portfolio',
    'رزرو آنلاین ما ۳ برابر شد؛ سایت در یک شب زنده بود':
      'Our online bookings tripled — the site was live overnight',
    'دقیقاً همان انرژی باشگاه — عضویت آنلاین بی‌دردسر':
      'Exactly the energy of our gym — online memberships made effortless',
    'شیک‌تر از چیزی که تصور می‌کردم؛ مشتری‌ها عاشقش شدند':
      'More elegant than I imagined — our customers love it',
    'از ایده تا لانچ در یک روز؛ لایت‌هاوس ۹۹': 'From idea to launch in a day — Lighthouse 99',
    'تور مجازی و رزرو، همه در یک سایت دوزبانه': 'Virtual tours and booking, all in one bilingual site',
    'نوبت‌دهی آنلاین، تماس‌های تلفنی را نصف کرد': 'Online appointments cut our phone calls in half',
    'مالک': 'owner of',

    /* ---------- auth ---------- */
    'ورود به حساب تکو': 'Sign in to TECO',
    'ساخت حساب کاربری تکو': 'Create your TECO account',
    'ورود به حساب': 'Sign in',
    'ساخت حساب و شروع': 'Create account & start',
    'ساخت حساب': 'Sign up',
    'ورود': 'Sign in',
    'ثبت‌نام': 'Sign up',
    'با حساب GitHub': 'with your GitHub account',
    'یا با ایمیل': 'or with email',
    'نام نمایشی': 'Display name',
    'ایمیل': 'Email',
    'رمز عبور': 'Password',
    'حداقل ۸ کاراکتر': 'at least 8 characters',
    'تکرار رمز عبور': 'Repeat password',
    'تکرار رمز': 'Repeat password',
    'قوانین و حریم خصوصی تکو را می‌پذیرم': 'I accept the TECO terms and privacy policy',
    'قدرت رمز: ': 'Password strength: ',
    'قدرت رمز': 'Password strength',
    'خیلی ضعیف': 'Very weak',
    'ضعیف': 'Weak',
    'متوسط': 'Fair',
    'خوب': 'Good',
    'عالی': 'Excellent',
    '🔒 رمز عبور شما با SHA-256 و salt اختصاصی هش می‌شود و هرگز به‌صورت متن ساده ذخیره نمی‌گردد.':
      '🔒 Your password is hashed with SHA-256 and a unique salt — it is never stored in plain text.',
    'ایمیل معتبر وارد کنید': 'Enter a valid email address',
    'حسابی با این ایمیل یافت نشد': 'No account found with this email',
    'رمز عبور نادرست است': 'Incorrect password',
    'نام نمایشی را وارد کنید': 'Enter a display name',
    'این ایمیل قبلاً ثبت شده — وارد شوید': 'This email is already registered — please sign in',
    'رمز باید حداقل ۸ کاراکتر باشد': 'Password must be at least 8 characters',
    'رمز قوی‌تری انتخاب کنید (حروف بزرگ/کوچک و عدد)':
      'Choose a stronger password (upper/lowercase letters and a number)',
    'رمزها یکسان نیستند': 'Passwords do not match',
    'پذیرش قوانین الزامی است': 'You must accept the terms',
    '👋 خوش آمدید، ': '👋 Welcome back, ',
    '🎉 حساب شما ساخته شد، ': '🎉 Your account is ready, ',
    'از حساب خارج شدید': 'You have been signed out',

    /* ---------- dashboard ---------- */
    'داشبورد کاربری': 'Your dashboard',
    'پروژه‌های من': 'My projects',
    'اتصالات': 'Integrations',
    'تنظیمات': 'Settings',
    'پروژه': 'projects',
    'منتشرشده': 'published',
    'روی گیت‌هاب': 'on GitHub',
    'حساب پایه': 'Basic account',
    '🐙 گیت‌هاب متصل': '🐙 GitHub connected',
    'هنوز پروژه‌ای ذخیره نکرده‌اید.': 'You have not saved any projects yet.',
    'در چت بگویید چه سایتی می‌خواهید تا تکو بسازد.': 'Tell TECO in the chat what site you want.',
    'پیش‌نمایش': 'Preview',
    'پیش نمایش': 'Preview',
    'دانلود': 'Download',
    'حذف': 'Delete',
    'پروژه حذف شد': 'Project deleted',
    'ساخت ریپازیتوری و پوش خودکار پروژه‌ها': 'Create repositories and push projects automatically',
    'انتشار عمومی سایت با آدرس اختصاصی': 'Publish your site publicly with its own address',
    'متصل ✓': 'Connected ✓',
    'متصل نیست': 'Not connected',
    '🔗 اتصال حساب': '🔗 Connect account',
    'مدیریت اتصال': 'Manage connection',
    '🚀 پوش پروژه فعلی': '🚀 Push current project',
    'حساب:': 'Account:',
    'توکن ذخیره شده • پروژه‌ها مستقیم منتشر می‌شوند': 'Token saved • projects publish directly',
    'قطع اتصال': 'Disconnect',
    'اطلاعات حساب': 'Account details',
    'ذخیره': 'Save',
    'تاریخ عضویت': 'Member since',
    'امنیت': 'Security',
    'رمز فعلی': 'Current password',
    'رمز جدید': 'New password',
    'تکرار رمز جدید': 'Repeat new password',
    '🔒 تغییر رمز عبور': '🔒 Change password',
    'ترجیحات': 'Preferences',
    'زبان پیش‌فرض پروژه‌ها': 'Default project language',
    'زبان سایت‌های جدید': 'Language of new sites',
    'فارسی': 'Persian',
    'دوزبانه': 'Bilingual',
    'تم پیش‌فرض': 'Default theme',
    'حال‌وهوای بصری سایت‌ها': 'Visual mood of your sites',
    'تیره': 'Dark',
    'روشن': 'Light',
    'ذخیره خودکار پروژه‌ها': 'Auto-save projects',
    'پس از هر ساخت، خودکار ذخیره شود': 'Save automatically after each build',
    'اعلان‌های صوتی': 'Sound notifications',
    'هشدار هنگام تکمیل ساخت': 'Alert when a build completes',
    'امنیت رمز': 'Password security',
    'SHA-256 + salt اختصاصی': 'SHA-256 + unique salt',
    'فعال': 'Active',
    'مدیریت داده': 'Data management',
    '📤 خروجی JSON داده‌ها': '📤 Export data as JSON',
    'خروج از حساب': 'Sign out',
    '🗑 حذف کامل حساب و پروژه‌ها': '🗑 Delete account and all projects',
    'تایید شده': 'Verified',
    '✅ نام نمایشی به‌روز شد': '✅ Display name updated',
    '⚠️ نام نمی‌تواند خالی باشد': '⚠️ Name cannot be empty',
    'حساب یافت نشد': 'Account not found',
    'رمز فعلی نادرست است': 'Current password is incorrect',
    'رمز جدید ضعیف است (حداقل ۸ کاراکتر، حروف و عدد)':
      'New password is too weak (at least 8 characters, letters and a number)',
    'تکرار رمز مطابقت ندارد': 'Password confirmation does not match',
    '🔒 رمز عبور با موفقیت تغییر کرد': '🔒 Password changed successfully',
    '✓ تنظیمات ذخیره شد': '✓ Settings saved',
    '📤 داده‌های حساب خروجی گرفته شد': '📤 Account data exported',
    '⚠️ مطمئنید؟ برای حذف دائمی دوباره بزنید': '⚠️ Are you sure? Click again to delete permanently',
    'حساب و تمام پروژه‌ها حذف شد': 'Account and all projects deleted',
    '💾 پروژه در حساب شما ذخیره شد': '💾 Project saved to your account',
    '⚠️ برای ذخیره ابتدا وارد شوید': '⚠️ Sign in first to save',
    '⚠️ ابتدا وارد حساب شوید': '⚠️ Please sign in first',
    '• دیپلوی ✓': '• deployed ✓',
    '• گیت‌هاب ✓': '• GitHub ✓',

    /* ---------- github / vercel ---------- */
    'اتصال به GitHub': 'Connect to GitHub',
    'ارسال پروژه به GitHub': 'Push project to GitHub',
    'روش خودکار (پیشنهادی):': 'Automatic method (recommended):',
    'حساب گیت‌هاب خود را به تکو متصل کنید تا ریپازیتوری ساخته و پروژه مستقیماً پوش شود.':
      'Connect your GitHub account so TECO can create the repository and push the project directly.',
    '🔗 اتصال به حساب GitHub': '🔗 Connect GitHub account',
    'یا روش دستی': 'or do it manually',
    'فایل پروژه را دانلود کنید': 'Download the project file',
    'در پوشه پروژه:': 'In the project folder:',
    'در GitHub یک ریپوی جدید بسازید و': 'Create a new repo on GitHub and run',
    '⬇️ دانلود فایل پروژه': '⬇️ Download project file',
    'حساب گیت‌هاب شما متصل است.': 'Your GitHub account is connected.',
    'اتصال فعال از طریق Personal Access Token': 'Connected through a Personal Access Token',
    '🚀 ساخت ریپو و پوش پروژه': '🚀 Create repo & push project',
    'برای اتصال واقعی، یک': 'To connect for real, create a',
    'از گیت‌هاب بسازید. تکو با آن ریپازیتوری می‌سازد و پروژه را پوش می‌کند.':
      'on GitHub. TECO will use it to create the repository and push your project.',
    'بروید →': 'and open',
    'را تیک بزنید و توکن را کپی کنید': 'scope and copy the token',
    'توکن را اینجا وارد کنید — فقط در مرورگر خودتان ذخیره می‌شود':
      'Paste the token here — it is stored only in your own browser',
    'توکن را وارد کنید': 'Enter the token',
    '🔗 اتصال و تایید': '🔗 Connect & verify',
    'در حال بررسی…': 'Verifying…',
    'توکن نامعتبر یا دسترسی ناکافی است': 'Invalid token or insufficient permissions',
    '🔒 توکن فقط در localStorage مرورگر شما می‌ماند و به هیچ سروری ارسال نمی‌شود.':
      '🔒 The token stays in your browser localStorage and is never sent to any server.',
    '🔒 توکن فقط در مرورگر شما ذخیره می‌شود.': '🔒 The token is stored only in your browser.',
    '🐙 گیت‌هاب متصل شد: ': '🐙 GitHub connected: ',
    'اتصال گیت‌هاب قطع شد': 'GitHub disconnected',
    'در حال ساخت ریپو…': 'Creating repository…',
    '📦 ریپازیتوری ساخته شد: ': '📦 Repository created: ',
    '✅ پروژه با موفقیت پوش شد!': '✅ Project pushed successfully!',
    '⚠️ خطا در ارتباط با گیت‌هاب — توکن و دسترسی repo را بررسی کنید':
      '⚠️ GitHub request failed — check your token and repo scope',
    '✅ پروژه شما روی گیت‌هاب منتشر شد.': '✅ Your project is published on GitHub.',
    'index.html پوش شد': 'index.html pushed',
    'آماده': 'Ready',
    'حالا می‌توانید در Vercel روی': 'Now in Vercel you can click',
    'بزنید و همین ریپو را انتخاب کنید — از این پس هر تغییر خودکار دیپلوی می‌شود.':
      'and pick this repo — every change deploys automatically from now on.',
    '🐙 مشاهده ریپازیتوری': '🐙 Open repository',
    'اتصال به Vercel': 'Connect to Vercel',
    'حساب Vercel شما متصل است و پروژه‌ها مستقیماً منتشر می‌شوند.':
      'Your Vercel account is connected and projects publish directly.',
    'توکن فعال': 'Active token',
    'ذخیره‌شده در مرورگر شما': 'Stored in your browser',
    'برای انتشار مستقیم، یک': 'For direct publishing, create an',
    'از Vercel بسازید.': 'on Vercel.',
    'بزنید و نام دلخواه بگذارید': 'and give it any name',
    'توکن را کپی و اینجا وارد کنید': 'Copy the token and paste it here',
    '🔗 ذخیره و اتصال': '🔗 Save & connect',
    '▲ Vercel متصل شد': '▲ Vercel connected',
    'اتصال Vercel قطع شد': 'Vercel disconnected',
    'دیپلوی روی Vercel': 'Deploy to Vercel',
    'پروژه شما آماده انتشار است. با تایید شما، تکو آن را روی': 'Your project is ready to publish. With your approval TECO publishes it to',
    'منتشر می‌کند و آدرس عمومی تحویل می‌دهد.': 'and hands you a public address.',
    'حالت فعلی: دمو — با اتصال هوک دیپلوی n8n، این دکمه انتشار واقعی انجام می‌دهد.':
      'Current mode: demo — connect the n8n deploy hook and this button publishes for real.',
    '✅ تایید و دیپلوی': '✅ Approve & deploy',
    '🚀 ارسال به پایپ‌لاین دیپلوی…': '🚀 Sending to the deploy pipeline…',
    '✅ درخواست دیپلوی ثبت شد': '✅ Deploy request submitted',
    '⚠️ اتصال به هوک دیپلوی برقرار نشد': '⚠️ Could not reach the deploy hook',
    '🚀 شروع دیپلوی روی Vercel… (دمو)': '🚀 Starting Vercel deployment… (demo)',
    '📦 بیلد پروژه انجام شد': '📦 Project build complete',
    '🌐 در حال انتشار…': '🌐 Publishing…',
    '✅ منتشر شد: teco-site.vercel.app (نمونه)': '✅ Published: teco-site.vercel.app (sample)',
    'آموزش دیپلوی — سه روش': 'Deploy guide — three methods',
    '🖱️ روش ۱: کشیدن و رها کردن (ساده‌ترین)': '🖱️ Method 1: drag & drop (simplest)',
    'را دانلود و به': 'Download the file and rename it to',
    'تغییر نام دهید': '',
    'بروید': 'Go to',
    'شوید': '',
    'وارد': 'Open',
    'پوشه حاوی فایل را داخل صفحه بکشید — تمام! آدرس عمومی می‌گیرید':
      'Drag the folder containing the file onto the page — done, you get a public URL',
    '🐙 روش ۲: از طریق GitHub (پیشنهادی برای آپدیت‌های بعدی)':
      '🐙 Method 2: through GitHub (recommended for future updates)',
    'پروژه را طبق راهنمای GitHub پوش کنید': 'Push the project following the GitHub guide',
    'در Vercel روی': 'In Vercel click',
    'کلیک و ریپو را انتخاب کنید': 'and select the repository',
    'از این به بعد هر push خودکار دیپلوی می‌شود (CI/CD)':
      'From then on every push deploys automatically (CI/CD)',
    '⌨️ روش ۳: خط فرمان': '⌨️ Method 3: command line',
    'و دنبال‌کردن سوال‌ها': 'and follow the prompts',
    'برای پروداکشن:': 'For production:',
    'سپس': 'then',
    'دسترسی': 'the',

    /* ---------- generated site ---------- */
    'کسب‌وکار شما': 'Your business',
    'کسب‌وکار شما، آنلاین و درخشان.': 'Your business, online and brilliant.',
    '— حضور آنلاین حرفه‌ای': '— a professional online presence',
    '— ساخته‌شده با TECO': '— built with TECO',
    'شروع کنید': 'Get started',
    'خانه': 'Home',
    'خدمات': 'Services',
    'تماس': 'Contact',
    'آماده شروع هستید؟': 'Ready to get started?',
    'همین حالا با ما تماس بگیرید و کسب‌وکارتان را متحول کنید.':
      'Get in touch today and transform your business.',
    'تماس با ما': 'Contact us',
    'این بخش توسط ایجنت‌های تکو مطابق سفارش شما پیاده‌سازی شده است.':
      'This section was implemented by TECO agents exactly as you ordered.',
    'طراحی لوکس': 'Premium design',
    'سئوی آماده': 'SEO ready',
    'تست کامل': 'Fully tested',

    /* ---------- misc / files ---------- */
    '🎙️ در حال شنیدن…': '🎙️ Listening…',
    '⚠️ ورودی صوتی در دسترس نیست': '⚠️ Voice input is unavailable',
    '⚠️ مرورگر شما از ورودی صوتی پشتیبانی نمی‌کند': '⚠️ Your browser does not support voice input',
    '🖼️ تصویر از کلیپ‌بورد پیوست شد': '🖼️ Image attached from clipboard',
    '⚠️ حجم فایل بیش از ۶ مگابایت است': '⚠️ File is larger than 6 MB',
    'در حال اجرا': 'Running',
    'در صف': 'Queued',
    'تکمیل ✓': 'Done ✓',
    'نام': 'Name',
    'پیام': 'Message',
    'فایل': 'the file',
    /* ---------- palette + page title ---------- */
    'TECO — جزیره ایجنتیک | آژانس دیجیتال هوش مصنوعی': 'TECO — Agentic Island | AI Digital Agency',
    'TECO — جزیره ایجنتیک': 'TECO — Agentic Island',
    'تکو، اولین آژانس دیجیتال کاملاً مبتنی بر هوش مصنوعی. کسب‌وکارتان را توصیف کنید تا تیم ایجنت‌های تکو سایت کامل دوزبانه شما را بسازد.':
      'TECO is the first fully AI-native digital agency. Describe your business and the TECO agent team builds your complete bilingual website.',
    'سایت کامل خود را با تیم ایجنت‌های هوش مصنوعی تکو بسازید.':
      'Build your complete website with the TECO AI agent team.',
    'پروژه جدید': 'New project',
    'آبی': 'Blue',
    'سبز': 'Green',
    'بنفش': 'Purple',
    'قرمز': 'Red',
    'نارنجی': 'Orange',
    'صورتی': 'Pink',
    'طلایی': 'Gold',
    'فیروزه': 'Teal',
    '/۷': '/7',
    'نشان': 'badge'
  };

  /* ------------------------------------------------------------------ */
  const STORE_KEY = 'teco_lang';
  let lang = 'fa';
  try { lang = localStorage.getItem(STORE_KEY) || 'fa'; } catch (e) {}

  const keys = Object.keys(DICT).sort((a, b) => b.length - a.length);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RE = new RegExp(keys.map(esc).join('|'), 'g');
  const FA = /[؀-ۿ]/;

  function translate(str) {
    if (lang === 'fa' || !str || !FA.test(str)) return str;
    return str.replace(RE, m => DICT[m] !== undefined ? DICT[m] : m);
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const v = node.nodeValue;
      if (v && FA.test(v)) {
        const t = translate(v);
        if (t !== v) node.nodeValue = t;
      }
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IFRAME') return;
    for (const a of ['placeholder', 'title', 'aria-label', 'value']) {
      if (node.hasAttribute && node.hasAttribute(a)) {
        const v = node.getAttribute(a);
        if (FA.test(v)) { const t = translate(v); if (t !== v) node.setAttribute(a, t); }
      }
    }
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  }

  function applyDirection() {
    const html = document.documentElement;
    html.lang = lang === 'fa' ? 'fa' : 'en';
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    html.classList.toggle('lang-en', lang === 'en');
    if (lang === 'en') {
      document.title = translate(document.title);
      document.querySelectorAll('meta[name="description"],meta[property^="og:"]').forEach(m => {
        const v = m.getAttribute('content');
        if (v && FA.test(v)) m.setAttribute('content', translate(v));
      });
    }
  }

  function setLang(next) {
    if (next === lang) return;
    try { localStorage.setItem(STORE_KEY, next); } catch (e) {}
    location.reload();
  }

  function buildToggle() {
    const host = document.querySelector('.nav-icons');
    if (!host) return;
    const chip = document.createElement('div');
    chip.className = 'icon-chip lang-chip';
    chip.title = lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی';
    chip.innerHTML = '<span class="globe">🌐</span>' + (lang === 'fa' ? 'EN' : 'فا');
    chip.addEventListener('click', () => setLang(lang === 'fa' ? 'en' : 'fa'));
    host.insertBefore(chip, host.firstChild);
  }

  function start() {
    applyDirection();
    buildToggle();
    if (lang === 'en') {
      walk(document.body);
      new MutationObserver(muts => {
        for (const m of muts) {
          for (const n of m.addedNodes) walk(n);
          if (m.type === 'characterData') walk(m.target);
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  // expose for generated-site HTML strings produced inside the app
  window.tecoLang = () => lang;
  window.tecoT = translate;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
