'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { AgentConfig } from './agents';
import { RoomState } from './useAgentEvents';
import HoloScreen from './HoloScreen';
import Agent from './Agent';

const S = 3.4;   // عرض کیوب
const Hh = 2.6;  // ارتفاع کیوب

export default function GlassCube({
  cfg, state, onHover,
}: {
  cfg: AgentConfig; state: RoomState; onHover: (c: AgentConfig | null) => void;
}) {
  const edgeRef = useRef<THREE.LineSegments>(null);
  const light = useRef<THREE.PointLight>(null);
  const [x, z] = cfg.pos;

  const stateColor =
    state === 'alert' ? '#ff5a7a' : state === 'done' ? '#2dd4bf' : cfg.accent;

  useFrame((s) => {
    const lit = state === 'working' || state === 'alert';
    if (light.current) {
      const target = lit ? 1.4 : 0.5;
      light.current.intensity += (target - light.current.intensity) * 0.1;
      light.current.color.set(stateColor);
    }
    const mat = edgeRef.current?.material as THREE.LineBasicMaterial | undefined;
    if (mat) {
      mat.color.set(stateColor);
      mat.opacity = lit ? 0.6 + Math.sin(s.clock.elapsedTime * 4) * 0.4 : 1;
    }
  });

  return (
    <group
      position={[x, 0, z]}
      onPointerOver={(e) => { e.stopPropagation(); onHover(cfg); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { onHover(null); document.body.style.cursor = 'auto'; }}
    >
      {/* بدنه شیشه‌ای PBR + لبه نئونی (Edges به‌عنوان فرزند مستقیم mesh) */}
      <mesh position={[0, Hh / 2, 0]}>
        <boxGeometry args={[S, Hh, S]} />
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.4}
          roughness={0.12}
          ior={1.25}
          chromaticAberration={0.03}
          backside
          color={'#bfe0ff'}
        />
        <Edges ref={edgeRef as any} threshold={15}>
          <lineBasicMaterial attach="material" color={cfg.accent} transparent toneMapped={false} />
        </Edges>
      </mesh>

      {/* حلقه نور کف اتاق */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 4]} position={[0, 0.04, 0]}>
        <ringGeometry args={[S * 0.6, S * 0.72, 4]} />
        <meshBasicMaterial color={stateColor} transparent opacity={0.5} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>

      <pointLight ref={light} position={[0, 1.8, 0]} distance={8} intensity={0.6} />

      {/* میز */}
      <mesh position={[0, 1.0, 0.2]} castShadow>
        <boxGeometry args={[1.8, 0.1, 0.9]} />
        <meshStandardMaterial color="#14213e" metalness={0.5} roughness={0.4} emissive={cfg.accent} emissiveIntensity={0.15} />
      </mesh>

      <HoloScreen type={cfg.screen} accent={cfg.accent} position={[-S / 2 + 0.9, 1.7, -S / 2 + 0.1]} rotation={[0, 0.2, 0]} />
      <Agent cfg={cfg} />
    </group>
  );
}
