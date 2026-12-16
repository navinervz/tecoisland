'use client';
import { useMemo } from 'react';
import * as THREE from 'three';

// یک صفحه هولوگرافیک با تکسچر کانواس (نمودار/کد/مغز/گلوب/...).
export default function HoloScreen({
  type, accent, position, rotation,
}: {
  type: string; accent: string;
  position: [number, number, number]; rotation?: [number, number, number];
}) {
  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 180;
    const x = c.getContext('2d')!;
    x.fillStyle = '#050f24'; x.fillRect(0, 0, 256, 180);
    x.strokeStyle = accent; x.lineWidth = 3; x.strokeRect(4, 4, 248, 172);
    x.fillStyle = accent; x.strokeStyle = accent; x.shadowColor = accent; x.shadowBlur = 12;
    if (type === 'bars') for (let i = 0; i < 6; i++) { const h = 30 + Math.random() * 110; x.fillRect(24 + i * 36, 160 - h, 22, h); }
    else if (type === 'code') { x.font = '16px monospace'; ['const build=()=>{', '  render(site);', '  qa.check();', '}'].forEach((l, i) => x.fillText(l, 18, 42 + i * 30)); }
    else if (type === 'brain') { x.lineWidth = 4; x.beginPath(); x.arc(128, 90, 48, 0, 7); x.stroke(); x.beginPath(); x.moveTo(128, 44); x.lineTo(128, 138); x.stroke(); }
    else if (type === 'globe') { x.lineWidth = 3; x.beginPath(); x.arc(128, 90, 52, 0, 7); x.stroke(); x.beginPath(); x.ellipse(128, 90, 20, 52, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(76, 90); x.lineTo(180, 90); x.stroke(); }
    else if (type === 'ring') { x.lineWidth = 6; x.beginPath(); x.arc(128, 90, 44, 0, 5); x.stroke(); }
    else { x.lineWidth = 4; x.beginPath(); x.ellipse(128, 90, 68, 36, 0, 0, 7); x.stroke(); x.beginPath(); x.arc(128, 90, 15, 0, 7); x.fill(); }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [type, accent]);

  return (
    <mesh position={position} rotation={rotation as any}>
      <planeGeometry args={[1.7, 1.2]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}
