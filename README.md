# Teco — Virtual Office (Next.js + React Three Fiber)

دفتر مجازی سه‌بعدی و زنده‌ی Teco: ۶ اتاق شیشه‌ای ایزومتریک، کارمندهایی که پشت میز کار می‌کنند،
خیابان‌های نئونی، میز پذیرش کانسیرژ، و اتصال به `agent_events` واقعی Supabase.
مطابق کانسپت مرجع، با دوربین ایزومتریک + شیشه PBR + نور HDRI + پست‌پروسسینگ سینماتیک.

## اجرا (۳ گام)

```bash
npm install
cp .env.local.example .env.local   # اختیاری؛ فقط برای حالت Live
npm run dev
```

سپس http://localhost:3000 را باز کن. بدون Supabase هم اجرا می‌شود و صحنه در **حالت شبیه‌سازی**
کل پایپ‌لاین SiteGen را نمایش می‌دهد (شامل حلقه Reject قرمز QA).

## دو حالت داده

- **Sim (پیش‌فرض):** بدون تنظیم Supabase، یک شبیه‌سازی سینماتیک از پایپ‌لاین اجرا می‌شود.
- **Live:** اگر `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` را در `.env.local`
  بگذاری، به Realtime روی جدول `agent_events` وصل می‌شود و وضعیت اتاق‌ها/بیم‌ها را از رویدادهای
  واقعی درایو می‌کند. نگاشت نقش‌ها در `src/agents.ts` (ثابت `ROLE_TO_ROOM`).

## مدل‌های انسانی فوتورئال (رسیدن به سطح عکس مرجع)

پیش‌فرض با کاراکترهای استایلایز اجرا می‌شود تا همین حالا کار کند. برای انسان‌های واقعی:

1. در `src/agents.ts` مقدار `PHOTOREAL` را `true` کن.
2. مدل‌های GLB را در `public/models/` بگذار با نام‌های `agent-seo.glb`، `agent-back.glb` و ...
3. منابع رایگان:
   - **Ready Player Me** (readyplayer.me) — آواتار فول‌بادی فوتورئال بساز، خروجی GLB بگیر.
   - **Mixamo** (mixamo.com، رایگان با اکانت Adobe) — کاراکتر بیزنسی + انیمیشن «Typing»
     یا «Sitting» را دانلود کن، در Blender روی آواتار retarget کن و GLB خروجی بگیر.
   - اگر مدل انیمیشن داخلی داشته باشد، خودکار پخش می‌شود؛ اگر نه، کد یک تایپِ رویه‌ای روی
     استخوان‌های بازو اعمال می‌کند (`src/Agent.tsx`).

> نکته صادقانه: این یک صحنه‌ی **بلادرنگ** است (تعاملی/متحرک). کیفیتش به مدل‌ها و HDRI بستگی دارد
> و برای رسیدن به فوتورئالِ عکس، گام مدل‌های بالا لازم است.

## تم / پالت

`src/theme.ts` → `PALETTE` را بین `'turquoise'` (عین عکس مرجع) و `'sapphire'` (یاقوت کبود، طبق PRD) عوض کن.

## ساختار

```
app/           layout, page (بارگذاری client-only صحنه) , globals.css
src/
  Experience.tsx      Canvas، دوربین ایزو، نور، HDRI، پست‌پروسسینگ، مونتاژ صحنه
  GlassCube.tsx       اتاق شیشه‌ای + میز + اسکرین + ایجنت + حالت رنگی
  Agent.tsx           کاراکتر (استایلایز یا GLB فوتورئال) + انیمیشن
  HoloScreen.tsx      صفحه هولوگرافیک (تکسچر کانواس)
  NeonStreets.tsx     خیابان‌های نئونی + بیم‌های متحرک
  Concierge.tsx       میز پذیرش + لوگو
  DashboardOverlay.tsx نوار ناوبری + پنل‌های پایین
  useAgentEvents.ts   وضعیت اتاق‌ها (Sim یا Supabase Realtime)
  supabase.ts         کلاینت Supabase
  agents.ts / theme.ts  پیکربندی و تم
```

## قدم‌های بعدی پیشنهادی
- افزودن سالن اول‌شخص «Preview Gallery» با کنترل PointerLock و نمایش سایت مستأجر روی دیوار.
- تبدیل صحنه‌ی Sim به داده‌ی واقعی با فعال‌کردن `.env.local`.
- بهینه‌سازی موبایل: کاهش کیفیت سایه/پست‌پروسسینگ روی دستگاه‌های ضعیف.
