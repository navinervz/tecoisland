'use client';
import { useRef, useEffect, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import { PHOTOREAL, AgentConfig } from './agents';

// ---- کاراکتر استایلایز (بدون اَسِت) — همیشه اجرا می‌شود ----
function PrimitiveHuman({ suit }: { suit: string }) {
  const la = useRef<THREE.Group>(null);
  const ra = useRef<THREE.Group>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    const k = Math.sin(t * 8);
    if (la.current) la.current.rotation.x = -0.6 + k * 0.3;
    if (ra.current) ra.current.rotation.x = -0.6 - k * 0.3;
  });
  return (
    <group>
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.4, 0.95, 16]} />
        <meshStandardMaterial color={suit} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, 2.02, 0]} castShadow>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshStandardMaterial color="#dcc4a8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.08, 0]}>
        <sphereGeometry args={[0.25, 24, 24, 0, 6.3, 0, 1.5]} />
        <meshStandardMaterial color="#2a2622" roughness={0.85} />
      </mesh>
      <group ref={la} position={[-0.32, 1.62, 0.05]}>
        <mesh position={[0, -0.02, 0.2]} rotation={[Math.PI / 2.1, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.5, 10]} />
          <meshStandardMaterial color={suit} roughness={0.6} />
        </mesh>
      </group>
      <group ref={ra} position={[0.32, 1.62, 0.05]}>
        <mesh position={[0, -0.02, 0.2]} rotation={[Math.PI / 2.1, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.5, 10]} />
          <meshStandardMaterial color={suit} roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

// ---- مدل انسانی واقعی (GLB) — با پوز و تایپ رویه‌ای ----
function GLBHuman({ url }: { url: string }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(url);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    if (names.length && actions[names[0]]) {
      actions[names[0]]!.reset().fadeIn(0.3).play();
    }
  }, [actions, names]);

  // اگر مدل انیمیشن نداشت، پوز/تایپ رویه‌ای روی استخوان‌های بازو
  useFrame((s) => {
    if (animations.length) return;
    const t = s.clock.elapsedTime;
    scene.traverse((o: any) => {
      if (!o.isBone) return;
      const n: string = o.name;
      if (n.includes('RightArm') || n.includes('LeftArm')) o.rotation.z = n.includes('Right') ? -1.2 : 1.2;
      if (n.includes('ForeArm')) o.rotation.x = -1.1 + Math.sin(t * 8 + (n.includes('Right') ? 0 : Math.PI)) * 0.25;
    });
  });

  return <primitive ref={group} object={scene} />;
}

export default function Agent({ cfg }: { cfg: AgentConfig }) {
  return (
    <group position={[0, 0, -0.6]}>
      {PHOTOREAL && cfg.model ? (
        <Suspense fallback={<PrimitiveHuman suit={cfg.suit} />}>
          <GLBHuman url={cfg.model} />
        </Suspense>
      ) : (
        <PrimitiveHuman suit={cfg.suit} />
      )}
    </group>
  );
}
