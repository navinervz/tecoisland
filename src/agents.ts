// ---------------------------------------------------------------------------
// پیکربندی ۶ ایجنت Teco. موقعیت‌ها روی صفحه ایزومتریک، صفحه هولوگرافیک، و مدل.
//
// PHOTOREAL:
//   false → کاراکترهای استایلایز (بدون اَسِت، همین حالا اجرا می‌شود)
//   true  → مدل انسانی واقعی از فایل GLB در public/models لود می‌شود
//           (راهنمای گرفتن رایگان اَسِت‌ها در README، بخش «مدل‌های انسانی»)
// ---------------------------------------------------------------------------
export const PHOTOREAL = false;

export type AgentConfig = {
  id: string;
  name: string;
  role: string;
  screen: 'globe' | 'brain' | 'code' | 'bars' | 'ring' | 'eye';
  pos: [number, number]; // [x, z]
  accent: string;
  suit: string;
  model?: string; // مسیر GLB وقتی PHOTOREAL=true
};

export const AGENTS: AgentConfig[] = [
  { id: 'seo',   name: 'SEO Surgeon',       role: 'سئوی دوزبانه، hreflang، CWV', screen: 'globe', pos: [-7, -5],  accent: '#5fd0ff', suit: '#33405c', model: '/models/agent-seo.glb' },
  { id: 'back',  name: 'Backend Architect', role: 'معماری، ساختار، Supabase',    screen: 'brain', pos: [-8, 1.5],  accent: '#3f9bff', suit: '#2a3550', model: '/models/agent-back.glb' },
  { id: 'copy',  name: 'Copy Strategist',   role: 'کپی بومی fa/en',              screen: 'code',  pos: [-5.5, 7],  accent: '#7fb0ff', suit: '#3c3a4e', model: '/models/agent-copy.glb' },
  { id: 'fe',    name: 'Frontend Artisan',  role: 'رابط لوکس، رقابت A/B',        screen: 'code',  pos: [0.5, -1.5], accent: '#4aa6ff', suit: '#28405e', model: '/models/agent-fe.glb' },
  { id: 'qa',    name: 'QA Sentinel',       role: 'بازرسی، a11y، RTL، امنیت',    screen: 'bars',  pos: [6, -5.5],  accent: '#5fd0ff', suit: '#333f58', model: '/models/agent-qa.glb' },
  { id: 'dev',   name: 'DevOps Engineer',   role: 'انتشار Vercel، CI/CD',        screen: 'ring',  pos: [8.5, 2],   accent: '#3f9bff', suit: '#2e3a54', model: '/models/agent-dev.glb' },
];

// مرکز میز پذیرش
export const CONCIERGE_POS: [number, number] = [1, 8];

// نگاشت نقش‌های واقعی پایپ‌لاین SiteGen → id اتاق (برای درایو با agent_events)
export const ROLE_TO_ROOM: Record<string, string> = {
  'Structure Planner': 'back',
  'Backend Architect': 'back',
  'Full-Stack Lead': 'back',
  'Brand Identity Director': 'copy',
  'Copy Strategist': 'copy',
  'SEO Surgeon': 'seo',
  'Media Curator': 'fe',
  'Frontend Artisan': 'fe',
  'Frontend Artisan A': 'fe',
  'Frontend Artisan B': 'fe',
  'Creative Director': 'fe',
  'QA Sentinel': 'qa',
  'DevOps Engineer': 'dev',
  'Publish': 'dev',
};
