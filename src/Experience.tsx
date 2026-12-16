'use client';
import { useRef, useState } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Environment, OrthographicCamera, ContactShadows, Html } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { AGENTS, AgentConfig } from './agents';
import { THEME } from './theme';
import { useAgentEvents } from './useAgentEvents';
import GlassCube from './GlassCube';
import NeonStreets from './NeonStreets';
import Concierge from './Concierge';

// دوربین ایزومتریک با پارالاکس نرم موس. zoom بر اساس ارتفاع کانواس تنظیم می‌شود.
function CameraRig() {
  const cam = useRef<THREE.OrthographicCamera>(null);
  const mx = useRef(0);
  const { size } = useThree();
  useFrame(({ pointer }) => {
    if (!cam.current) return;
    mx.current += (pointer.x - mx.current) * 0.05;
    cam.current.position.set(24 + mx.current * 4, 22, 24 - mx.current * 4);
    cam.current.lookAt(0, 1.5, 0);
    const z = size.height / 32; // ~۳۲ واحد جهانی در ارتفاع دیده شود
    if (Math.abs(cam.current.zoom - z) > 0.5) {
      cam.current.zoom = z;
      cam.current.updateProjectionMatrix();
    }
  });
  return (
    <OrthographicCamera
      ref={cam}
      makeDefault
      position={[24, 22, 24]}
      zoom={size.height / 32}
      near={0.1}
      far={200}
    />
  );
}

function Tooltip({ cfg }: { cfg: AgentConfig | null }) {
  if (!cfg) return null;
  return (
    <Html position={[cfg.pos[0], 3.4, cfg.pos[1]]} center distanceFactor={22}>
      <div style={{
        background: 'rgba(8,24,50,.95)', border: `1px solid ${cfg.accent}`, borderRadius: 8,
        padding: '6px 10px', color: '#eaf5ff', font: '600 13px Inter, sans-serif', whiteSpace: 'nowrap',
        boxShadow: '0 4px 20px rgba(0,0,0,.5)',
      }}>
        {cfg.name}<span style={{ color: '#8fb4ff', marginInlineStart: 8 }}>{cfg.role}</span>
      </div>
    </Html>
  );
}

function Scene() {
  const { states, beamsRef } = useAgentEvents();
  const [hover, setHover] = useState<AgentConfig | null>(null);

  return (
    <>
      <CameraRig />
      <color attach="background" args={[THEME.bg]} />
      <fog attach="fog" args={[THEME.fog, 30, 66]} />

      <hemisphereLight args={['#3a5fa0', '#0a1428', 0.7]} />
      <directionalLight
        position={[14, 26, 10]} intensity={1.1} castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-26} shadow-camera-right={26}
        shadow-camera-top={26} shadow-camera-bottom={-26} shadow-camera-far={80}
      />
      <directionalLight position={[-12, 8, -6]} intensity={0.5} color={THEME.neonDeep} />

      {/* HDRI برای بازتاب شیشه و نور محیطی */}
      <Environment preset="night" background={false} />

      {/* کف */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={THEME.floor} metalness={0.85} roughness={0.35} />
      </mesh>
      <gridHelper args={[80, 40, THEME.neonDeep, '#0e1f42']} position={[0, 0.02, 0]} />
      <ContactShadows position={[0, 0.03, 0]} opacity={0.5} scale={60} blur={2.5} far={12} />

      <NeonStreets beamsRef={beamsRef} />
      <Concierge />
      {AGENTS.map((a) => (
        <GlassCube key={a.id} cfg={a} state={states[a.id]} onHover={setHover} />
      ))}
      <Tooltip cfg={hover} />

      <EffectComposer disableNormalPass>
        <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.6} luminanceSmoothing={0.3} />
        <DepthOfField focusDistance={0.02} focalLength={0.05} bokehScale={2.2} />
        <Vignette eskil={false} offset={0.25} darkness={0.75} />
      </EffectComposer>
    </>
  );
}

export default function Experience() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
    >
      <Scene />
    </Canvas>
  );
}
