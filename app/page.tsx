'use client';
import dynamic from 'next/dynamic';
import DashboardOverlay from '@/src/DashboardOverlay';

// R3F must be client-only (no SSR)
const Experience = dynamic(() => import('@/src/Experience'), { ssr: false });

export default function Home() {
  return (
    <main id="scene-root">
      <Experience />
      <DashboardOverlay />
    </main>
  );
}
