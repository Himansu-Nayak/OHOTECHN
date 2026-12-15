'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useMotion } from '@/components/experience/MotionContext';

interface SceneContentProps {
  scrollProgress: number;
  pointer: { normalizedX: number; normalizedY: number };
  isReducedMotion: boolean;
}

function DistributedStackModel({ scrollProgress, pointer, isReducedMotion }: SceneContentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const tier1Ref = useRef<THREE.Mesh>(null);
  const tier2Ref = useRef<THREE.Mesh>(null);
  const tier3Ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (isReducedMotion) {
      groupRef.current.rotation.x = 0.45;
      groupRef.current.rotation.y = 0.65;
      return;
    }

    // Scroll-linked rotation synced with Lenis/GSAP scroll authority
    const targetRotY = scrollProgress * Math.PI * 3 + pointer.normalizedX * 0.4;
    const targetRotX = 0.35 + pointer.normalizedY * 0.25;

    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      3.5,
      delta
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      targetRotX,
      3.5,
      delta
    );

    // Subtle counter-rotation for internal compute core
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.6;
      coreRef.current.rotation.z += delta * 0.4;
    }

    // Subtle breathing pulse on tier layers
    if (tier1Ref.current && tier3Ref.current) {
      tier1Ref.current.position.y = 1.15 + Math.sin(Date.now() * 0.002) * 0.05;
      tier3Ref.current.position.y = -1.15 - Math.sin(Date.now() * 0.002) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Tier 1: Ingress / Edge Gateway Layer */}
      <mesh ref={tier1Ref} position={[0, 1.15, 0]}>
        <boxGeometry args={[2.6, 0.08, 2.6]} />
        <meshStandardMaterial
          color="#06b6d4"
          metalness={0.75}
          roughness={0.2}
          transparent
          opacity={0.85}
          wireframe={false}
        />
      </mesh>
      {/* Tier 1 Wireframe Accent */}
      <mesh position={[0, 1.15, 0]}>
        <boxGeometry args={[2.64, 0.1, 2.64]} />
        <meshBasicMaterial color="#22d3ee" wireframe />
      </mesh>

      {/* Tier 2: Microservices & Event Core (Central Platform) */}
      <mesh ref={tier2Ref} position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 0.1, 3.2]} />
        <meshStandardMaterial
          color="#10b981"
          metalness={0.8}
          roughness={0.25}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Tier 2 Wireframe Accent */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.24, 0.12, 3.24]} />
        <meshBasicMaterial color="#34d399" wireframe />
      </mesh>

      {/* Tier 3: Distributed State & Database Infrastructure */}
      <mesh ref={tier3Ref} position={[0, -1.15, 0]}>
        <boxGeometry args={[2.6, 0.08, 2.6]} />
        <meshStandardMaterial
          color="#3b82f6"
          metalness={0.85}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Tier 3 Wireframe Accent */}
      <mesh position={[0, -1.15, 0]}>
        <boxGeometry args={[2.64, 0.1, 2.64]} />
        <meshBasicMaterial color="#60a5fa" wireframe />
      </mesh>

      {/* Central Rotating Autonomous Compute Node */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={coreRef} position={[0, 0, 0]}>
          <octahedronGeometry args={[0.65, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#10b981"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Inter-Tier Communication Conduit Rods */}
      {[
        [-1.0, -1.0],
        [1.0, -1.0],
        [-1.0, 1.0],
        [1.0, 1.0],
      ].map(([cx, cz], idx) => (
        <mesh key={idx} position={[cx, 0, cz]}>
          <cylinderGeometry args={[0.02, 0.02, 2.4, 8]} />
          <meshBasicMaterial color="#10b981" transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Satellite Node Clusters orbiting edges */}
      {[
        [1.8, 1.15, 0],
        [-1.8, -1.15, 0],
        [0, 0, 2.1],
        [0, 0, -2.1],
      ].map(([sx, sy, sz], idx) => (
        <mesh key={`sat-${idx}`} position={[sx, sy, sz]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#06b6d4' : '#10b981'}
            emissive={idx % 2 === 0 ? '#06b6d4' : '#10b981'}
            emissiveIntensity={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function ArchitectureSvgFallback({ isReducedMotion = false }: { isReducedMotion?: boolean }) {
  return (
    <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 bg-[#07090e] overflow-hidden select-none">
      {/* Precision Technical Grid Background */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none bg-[linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:2rem_2rem]" 
      />

      {/* SVG Isometric Architecture Blueprint */}
      <svg
        viewBox="0 0 400 320"
        className="w-full max-w-[340px] sm:max-w-[400px] h-auto drop-shadow-[0_12px_24px_rgba(6,182,212,0.15)] relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Distributed System Architecture Blueprint"
      >
        {/* Tier 1: Ingress Edge Gateway (Top Plate) */}
        <g className={isReducedMotion ? '' : 'animate-pulse'} style={{ animationDuration: '4s' }}>
          <polygon
            points="200,40 330,105 200,170 70,105"
            fill="rgba(6, 182, 212, 0.12)"
            stroke="#22d3ee"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
          <circle cx="200" cy="105" r="4" fill="#38bdf8" />
          <text x="200" y="95" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">
            TIER 1 • INGRESS GATEWAY
          </text>
        </g>

        {/* Conduit Rods linking Tier 1 to Tier 2 */}
        <line x1="120" y1="125" x2="120" y2="185" stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        <line x1="280" y1="125" x2="280" y2="185" stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

        {/* Tier 2: Microservices Core (Middle Plate) */}
        <g>
          <polygon
            points="200,120 350,195 200,270 50,195"
            fill="rgba(16, 185, 129, 0.15)"
            stroke="#10b981"
            strokeWidth="2"
          />
          {/* Central Hex Core */}
          <polygon
            points="200,175 220,185 220,205 200,215 180,205 180,185"
            fill="#10b981"
            opacity="0.8"
          />
          <text x="200" y="165" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
            TIER 2 • EVENT STREAM & CORE
          </text>
        </g>

        {/* Conduit Rods linking Tier 2 to Tier 3 */}
        <line x1="100" y1="215" x2="100" y2="265" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        <line x1="300" y1="215" x2="300" y2="265" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

        {/* Tier 3: Distributed State & Database (Base Plate) */}
        <g>
          <polygon
            points="200,190 320,250 200,310 80,250"
            fill="rgba(59, 130, 246, 0.12)"
            stroke="#60a5fa"
            strokeWidth="1.5"
          />
          <text x="200" y="255" textAnchor="middle" fill="#60a5fa" fontSize="9" fontFamily="monospace" fontWeight="bold">
            TIER 3 • DISTRIBUTED STATE (POSTGRESQL 17)
          </text>
        </g>
      </svg>

      {/* Dynamic Telemetry Status Strip */}
      <div className="mt-3 flex items-center justify-between w-full max-w-[340px] px-3 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-slate-400 z-10 backdrop-blur-sm">
        <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          NODE TOPOLOGY ACTIVE
        </span>
        <span className="text-slate-400 font-semibold">SPRING BOOT 4 • JAVA 21</span>
      </div>
    </div>
  );
}

export function ArchitectureCoreScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const { scrollProgress, pointer, isReducedMotion } = useMotion();

  useEffect(() => {
    setMounted(true);

    // Viewport width detection
    if (typeof window !== 'undefined') {
      setIsMobile(window.innerWidth < 768);
      const handleResize = () => setIsMobile(window.innerWidth < 768);
      window.addEventListener('resize', handleResize, { passive: true });
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // 1. Intersection Observer: pause rendering when offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  // 2. Tab Visibility Listener: pause rendering when tab is hidden
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const shouldRenderWebGL = mounted && !isMobile && !isReducedMotion;
  const isActivelyAnimating = isInView && isTabVisible;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[380px] lg:min-h-[460px] overflow-hidden bg-[#07090e] border border-white/10 rounded-2xl shadow-2xl"
    >
      {/* Instant, crisp SVG Blueprint Fallback (renders on SSR and first paint) */}
      <ArchitectureSvgFallback isReducedMotion={isReducedMotion} />

      {/* Progressive 3D Canvas Mount */}
      {shouldRenderWebGL && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 pointer-events-auto ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Canvas
            dpr={[1, 1.5]}
            frameloop={isActivelyAnimating ? 'always' : 'never'}
            camera={{ position: [0, 1.5, 5.5], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onCreated={() => setCanvasReady(true)}
          >
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
            <directionalLight position={[-5, -4, -3]} intensity={0.6} color="#06b6d4" />
            <pointLight position={[0, 0, 0]} intensity={1.5} color="#10b981" distance={4} />

            <DistributedStackModel
              scrollProgress={scrollProgress}
              pointer={pointer}
              isReducedMotion={isReducedMotion}
            />
          </Canvas>
        </div>
      )}
    </div>
  );
}

export default ArchitectureCoreScene;
