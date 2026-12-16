# پروژه SiteGen — سند معماری و ورک‌فلوی n8n (نسخه 1.0)

> منبع: سند پروژه‌ی Teco (`3-sitegen-architecture-and-n8n-workflow.md`). پایپ‌لاینی که در عمل در n8n ساخته شده
> از این نسخه جلوتر است (Brand Identity، Media Curator، Artisan A/B + Creative Director، Full-Stack Lead و AI Gateway) —
> جزئیات در `README.md` و `n8n/README.md`.

**پروژه اول Teco:** پلتفرم سایت‌ساز مبتنی بر هوش مصنوعی، دوزبانه (فارسی/انگلیسی) از روز اول.

---

## ۱. نوع محصول

**AI-First با ویرایش سکشن‌محور (Section-Level Regeneration)**

1. **فاز MVP:** کاربر کسب‌وکارش را در یک فرم گفتگومحور توصیف می‌کند → AI کل سایت را می‌سازد (ساختار + کپی دوزبانه + دیزاین) → پیش‌نمایش زنده → انتشار با یک کلیک روی ساب‌دامین (`brand.sitegen.app`).
2. **تمایز کلیدی (به جای Drag & Drop سنگین):** کاربر روی هر سکشن کلیک می‌کند و با **دستور متنی** آن را تغییر می‌دهد («این بخش رو مینیمال‌تر کن»، «یه بخش قیمت‌گذاری سه‌ستونه اضافه کن»).
3. **فاز بعدی:** ویرایش Inline سبک (تغییر متن و عکس مستقیم روی صفحه) — نه Drag & Drop کامل.

**مزیت رقابتی:** دوزبانگی بومی fa/en با RTL بی‌نقص.

---

## ۲. استک فنی

| لایه | انتخاب | چرا |
|---|---|---|
| فرانت‌اند | Next.js 14+ (App Router) + TypeScript + Tailwind | SSR/ISR برای سایت‌های منتشرشده، اکوسیستم Vercel |
| انیمیشن | GSAP ScrollTrigger + Lenis + Framer Motion | Cinematic Scroll و Liquid Glass طبق استاندارد Frontend Artisan |
| بک‌اند | Next.js Route Handlers + Supabase (Postgres, Auth, Storage) | سرعت توسعه، RLS برای ایزوله‌سازی مستاجرها |
| تولید AI | n8n → AI Gateway (OpenRouter / Groq / Mistral / Gemini) | همان زیرساخت ایجنت‌های Teco |
| استقرار | Vercel + Wildcard Domain (`*.sitegen.app`) | Preview per PR، ساب‌دامین خودکار هر مستاجر |
| صف و جاب | Supabase Queues یا Upstash QStash | تولید سایت جاب پس‌زمینه است، نه request همزمان |

---

## ۳. معماری تولید سایت (طرح اولیه)

```
کاربر بریف می‌دهد
      │
[1] Brief Extractor ──► brand_brief JSON
      │
[2] Structure Planner ──► فهرست صفحات و سکشن‌ها
      │
      ├──► [3a] Copy Strategist ──► کپی دوزبانه هر سکشن
      ├──► [3b] SEO Surgeon ──► کلمات کلیدی، متادیتا، JSON-LD، hreflang
      │
[4] Frontend Artisan ──► کامپوننت‌ها با design tokens + کپی تزریق‌شده
      │
[5] QA Sentinel ──► approved / rejected (حلقه اصلاح حداکثر ۲ بار)
      │
[6] Assembler ──► ذخیره site_definition در Supabase ──► پیش‌نمایش زنده
      │
[7] Publish ──► DevOps pipeline ──► ساب‌دامین مستاجر روی Vercel
```

**تصمیم معماری مهم:** خروجی تولید یک **`site_definition` (JSON)** است، نه کد خام. سایت هر مستاجر به صورت داده در دیتابیس ذخیره می‌شود و یک رندرر واحد در Next.js آن را رندر می‌کند. ویرایش سکشن‌محور یعنی آپدیت یک آبجکت JSON، و آپدیت رندرر یعنی آپدیت همه سایت‌ها همزمان.

---

## ۴. مدل داده اولیه (Supabase)

- `users` — Supabase Auth
- `sites` — id, owner_id, name, subdomain, status(draft/published), default_locale
- `site_versions` — id, site_id, definition(JSONB), created_at ← هر تغییر یک نسخه (Undo رایگان)
- `sections_library` — کاتالوگ انواع سکشن (hero_cinematic, features_bento, pricing_glass, ...)
- `generation_jobs` — id, site_id, status, cost_tokens, error
- RLS: هر کاربر فقط ردیف‌های `owner_id = auth.uid()` خودش را می‌بیند. سایت‌های published برای رندر عمومی از طریق service role خوانده می‌شوند.

> در Workflow A فعلی، ذخیره در `site_versions` با upsert روی `task_id` انجام می‌شود (فیلدهای `task_id`, `client_ref`, `status`, `cost_tokens`, `definition`).

---

## ۵. ورک‌فلوهای n8n

**Workflow A — Site Generation:** ساخته شده (۷۵ نود). جزئیات در `n8n/README.md`.

**Workflow B — Section Edit (ساخته نشده):** Webhook (site_id + section_id + دستور کاربر) → Classifier → Frontend Artisan یا Copy Strategist → QA سبک → درج نسخه جدید.

**Workflow C — Publish (ساخته نشده):** Webhook → آپدیت status → فراخوانی Vercel API برای اتصال ساب‌دامین → اعلان به کاربر.

**قواعد n8n:**
- بعد از هر نود AI، یک نود Code برای `JSON.parse` و ولیدیشن قرارداد خروجی.
- کلیدها فقط در Credentials n8n، نه داخل نودها.
- فیلدهای `onError` / `retryOnFail` / `maxTries` / `waitBetweenTries` تنظیمات نود هستند (کنار `parameters`)، نه پارامتر.

---

## ۶. فازبندی اجرا

**فاز ۰ — زیرساخت:**
1. ریپو + CI (lint / typecheck / build)
2. پروژه Supabase + مایگریشن جداول + RLS
3. پروژه Vercel + env strategy + دامنه wildcard

**فاز ۱ — هسته تولید:**
4. `sections_library` نسخه ۱ (۸ سکشن: hero سینماتیک، features بنتو، pricing گلس، testimonial، FAQ، CTA، footer، header شیشه‌ای)
5. رندرر Next.js برای `site_definition`
6. Workflow A در n8n ✅
7. فرم بریف گفتگومحور + صفحه پیش‌نمایش

**فاز ۲ — ویرایش و انتشار:**
8. Workflow B + UI انتخاب سکشن
9. Workflow C + sitemap/robots خودکار
10. داشبورد کاربر (لیست سایت‌ها، نسخه‌ها، Undo)

**فاز ۳ — درآمدزایی:**
11. پلن رایگان / پلن پرو
12. درگاه پرداخت (زرین‌پال + Stripe/LemonSqueezy)
