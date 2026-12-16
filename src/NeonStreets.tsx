'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AGENTS, CONCIERGE_POS } from './agents';
import { Beam } from './useAgentEvents';

// خیابان‌های نئونی روی کف که کانسیرژ را به اتاق‌ها وصل می‌کنند + بیم‌های متحرک.
export default function NeonStreets({ beamsRef }: { beamsRef: React.MutableRefObject<Beam[]> }) {
  const [cx, cz] = CONCIERGE_POS;

  const segs = useMemo(() => {
    const out: { pos: [number, number, number]; rot: number; len: number }[] = [];
    AGENTS.forEach((a) => {
      const pts: [number, number][] = [[cx, cz], [a.pos[0], cz], [a.pos[0], a.pos[1]]];
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, z1] = pts[i], [x2, z2] = pts[i + 1];
        const len = Math.hypot(x2 - x1, z2 - z1);
        if (len < 0.1) continue;
        out.push({ pos: [(x1 + x2) / 2, 0.06, (z1 + z2) / 2], rot: Math.atan2(x2 - x1, z2 - z1), len });
      }
    });
    return out;
  }, [cx, cz]);

  const posOf = (id: string): THREE.Vector3 => {
    if (id === 'concierge') return new THREE.Vector3(cx, 0.3, cz);
    const a = AGENTS.find((x) => x.id === id)!;
    return new THREE.Vector3(a.pos[0], 0.3, a.pos[1]);
  };

  const dots = useRef<THREE.Group>(null);
  useFrame(() => {
    const beams = beamsRef.current;
    const group = dots.current;
    if (!group) return;
    // اطمینان از وجود مش کافی
    while (group.children.length < beams.length) {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 10),
        new THREE.MeshBasicMaterial({ color: '#eaf7ff', toneMapped: false })
      );
      group.add(m);
    }
    for (let i = group.children.length - 1; i >= 0; i--) {
      const mesh = group.children[i] as THREE.Mesh;
      const beam = beams[i];
      if (!beam) { mesh.visible = false; continue; }
      mesh.visible = true;
      (mesh.material as THREE.MeshBasicMaterial).color.set(beam.color);
      const from = posOf(beam.from), to = posOf(beam.to);
      const bend = new THREE.Vector3(to.x, 0.3, from.z);
      const t = beam.t;
      const p = t < 0.5
        ? from.clone().lerp(bend, t * 2)
        : bend.clone().lerp(to, t * 2 - 1);
      mesh.position.copy(p);
      beam.t += 0.02;
    }
    beamsRef.current = beams.filter((b) => b.t < 1);
  });

  return (
    <group>
      {segs.map((s, i) => (
        <mesh key={i} position={s.pos} rotation={[0, s.rot, 0]}>
          <boxGeometry args={[0.14, 0.05, s.len]} />
          <meshBasicMaterial color="#5fd0ff" toneMapped={false} />
        </mesh>
      ))}
      <group ref={dots} />
    </group>
  );
}
