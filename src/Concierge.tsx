'use client';
import { useMemo } from 'react';
import * as THREE from 'three';
import { CONCIERGE_POS } from './agents';

export default function Concierge() {
  const [x, z] = CONCIERGE_POS;
  const logoTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const b = c.getContext('2d')!;
    b.fillStyle = '#0a1c3c'; b.fillRect(0, 0, 512, 256);
    b.textAlign = 'center'; b.fillStyle = '#eaf5ff';
    b.shadowColor = '#5fd0ff'; b.shadowBlur = 30;
    b.font = 'bold 76px Inter, sans-serif'; b.fillText('✦ Teco', 256, 120);
    b.font = 'bold 26px monospace'; b.fillStyle = '#5fd0ff';
    b.fillText('INTAKE CONCIERGE', 256, 182);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }, []);

  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 2.4, -1.4]}>
        <planeGeometry args={[6, 3]} />
        <meshBasicMaterial map={logoTex} transparent toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[4, 1.1, 1.4]} />
        <meshStandardMaterial color="#10203f" metalness={0.5} roughness={0.4} emissive="#2b6fd0" emissiveIntensity={0.35} />
      </mesh>
      <pointLight position={[0, 2, 0]} color="#5fd0ff" intensity={1.2} distance={10} />
    </group>
  );
}
