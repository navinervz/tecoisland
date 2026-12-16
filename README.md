# TECO — Agentic Island 🏝️

جزیره ایجنتیک تکو: یک صحنه سه‌بعدی زنده که در آن ایجنت‌های هوش مصنوعی تکو داخل اتاق‌های شیشه‌ای روی صخره‌های یک جزیره کار می‌کنند.

🔗 **دمو زنده:** [tecoisland.vercel.app](https://tecoisland.vercel.app)

## امکانات

- **صحنه سه‌بعدی Three.js** — جزیره ارگانیک با اقیانوس چندلایه، صخره، چمن تیغه‌ای، ۵۰+ درخت، شفق قطبی و سایه‌های real-time
- **۸ ایجنت تخصصی** — Frontend Artisan، Backend Architect، Copy Strategist، SEO Surgeon، DevOps Engineer، QA Sentinel، Research Lab، Data Analyst
- **چت‌بات هوشمند** — گفتگوی راهنما، آپلود عکس/فایل (drag & drop و paste)، استخراج پالت رنگ از تصویر مرجع، ورودی صوتی فارسی
- **استوری‌لاین زنده** — با ارسال درخواست، ایجنت‌ها هایپراکتیو می‌شوند و زنجیره وابستگی واقعی ورکفلو اجرا می‌شود
- **پیش‌نمایش زنده** — سایت تولیدشده داخل iframe با حالت دسکتاپ/تبلت/موبایل
- **ویرایش محاوره‌ای** — بعد از ساخت، با چت رنگ‌ها، تم، بخش‌ها و متن سایت را تغییر دهید
- **پرتال کاربری** — ثبت‌نام/ورود (SHA-256 + salt)، داشبورد پروژه‌ها، تنظیمات کامل
- **اتصالات** — GitHub (ساخت ریپو و پوش واقعی با API) و Vercel

## اجرا

فایل استاتیک تک‌فایلی است؛ نیازی به بیلد ندارد:

```bash
python -m http.server 8000
# سپس http://localhost:8000
```

## دیپلوی روی Vercel

پروژه کاملاً استاتیک است. تنظیمات در `vercel.json` اعمال می‌شود:

- **Framework Preset:** Other
- **Build Command:** خالی
- **Output Directory:** `.`

## اتصال به ورکفلوی n8n

در ابتدای اسکریپت `index.html`:

```js
const TECO_WORKFLOW = { endpoint: null, deployHook: null };
```

- `endpoint` را روی آدرس وبهوک n8n بگذارید تا چت درخواست را POST کند
- رویدادها از طریق `window.tecoEvent(ev)` صحنه را هدایت می‌کنند:

```js
{ type: 'task_start', agent: 'frontend', duration: 4 }
{ type: 'task_done',  agent: 'frontend' }
{ type: 'toast', text: '...' }
{ type: 'complete', site: { html: '...' } }
```

تا زمانی که رویداد `complete` نرسد، ایجنت‌ها در حالت فعال باقی می‌مانند و استوری‌لاین ادامه پیدا می‌کند.

## استک

Three.js (ESM از jsDelivr) · WebGL · Canvas API · Web Speech API · Web Crypto API — بدون فریم‌ورک، بدون بیلد.

---

© Teco Solutions
