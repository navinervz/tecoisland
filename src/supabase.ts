'use client';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | null = null;
let tried = false;

// اگر متغیرهای محیطی موجود باشند کلاینت می‌سازد، وگرنه null (حالت شبیه‌سازی).
export function getSupabase(): SupabaseClient | null {
  if (tried) return client;
  tried = true;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key && key !== 'your-anon-key-here') {
    client = createClient(url, key, { realtime: { params: { eventsPerSecond: 10 } } });
  }
  return client;
}
