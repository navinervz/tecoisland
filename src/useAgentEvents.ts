'use client';
import { useEffect, useRef, useState } from 'react';
import { AGENTS, ROLE_TO_ROOM } from './agents';
import { getSupabase } from './supabase';

export type RoomState = 'standby' | 'working' | 'done' | 'alert';
export type Beam = { id: number; from: string; to: string; color: string; t: number };

// وضعیت هر اتاق + بیم‌های در حال حرکت. اگر Supabase تنظیم شده باشد به agent_events
// وصل می‌شود؛ در غیر این صورت یک شبیه‌سازی سینماتیک از پایپ‌لاین SiteGen اجرا می‌شود.
export function useAgentEvents() {
  const [states, setStates] = useState<Record<string, RoomState>>(
    Object.fromEntries(AGENTS.map((a) => [a.id, 'standby']))
  );
  const beamsRef = useRef<Beam[]>([]);
  const beamId = useRef(0);

  const spawnBeam = (from: string, to: string, color: string) => {
    beamsRef.current.push({ id: beamId.current++, from, to, color, t: 0 });
  };
  const setRoom = (id: string, s: RoomState) =>
    setStates((prev) => (prev[id] === s ? prev : { ...prev, [id]: s }));

  useEffect(() => {
    const sb = getSupabase();
    if (sb) {
      // ---------- حالت LIVE: agent_events ----------
      const ch = sb
        .channel('agent_events')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'agent_events' }, (payload: any) => {
          const ev = payload.new;
          const room = ROLE_TO_ROOM[ev.agent_role] || 'fe';
          if (ev.type === 'start' || ev.type === 'progress') setRoom(room, 'working');
          else if (ev.type === 'verdict') setRoom(room, ev.payload?.verdict === 'rejected' ? 'alert' : 'done');
          else if (ev.type === 'done') setRoom(room, 'done');
          else if (ev.type === 'handoff') {
            const to = ROLE_TO_ROOM[ev.payload?.handoff_to] || 'fe';
            spawnBeam(room, to, ev.payload?.verdict === 'rejected' ? '#ff5a7a' : '#eaf7ff');
          }
        })
        .subscribe();
      return () => { sb.removeChannel(ch); };
    }

    // ---------- حالت SIM: شبیه‌سازی صادقانه پایپ‌لاین ----------
    const steps: Array<() => void> = [
      () => { setRoom('back', 'working'); spawnBeam('concierge', 'back', '#eaf7ff'); },
      () => { setRoom('back', 'done'); setRoom('copy', 'working'); setRoom('seo', 'working'); spawnBeam('back', 'copy', '#eaf7ff'); spawnBeam('back', 'seo', '#eaf7ff'); },
      () => { setRoom('copy', 'done'); setRoom('seo', 'done'); setRoom('fe', 'working'); spawnBeam('copy', 'fe', '#eaf7ff'); spawnBeam('seo', 'fe', '#eaf7ff'); },
      () => { setRoom('fe', 'done'); setRoom('qa', 'working'); spawnBeam('fe', 'qa', '#eaf7ff'); },
      () => { setRoom('qa', 'alert'); setRoom('fe', 'working'); spawnBeam('qa', 'fe', '#ff5a7a'); },
      () => { setRoom('fe', 'done'); setRoom('qa', 'working'); spawnBeam('fe', 'qa', '#eaf7ff'); },
      () => { setRoom('qa', 'done'); setRoom('dev', 'working'); spawnBeam('qa', 'dev', '#eaf7ff'); },
      () => { setRoom('dev', 'done'); spawnBeam('dev', 'concierge', '#2dd4bf'); },
      () => { AGENTS.forEach((a) => setRoom(a.id, 'standby')); },
    ];
    let i = 0;
    const iv = setInterval(() => { steps[i % steps.length](); i++; }, 2400);
    return () => clearInterval(iv);
  }, []);

  return { states, beamsRef };
}
