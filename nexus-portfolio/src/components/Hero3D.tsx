import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Html,
  Line,
  OrbitControls,
  Sparkles,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";
import { PORTFOLIO_CONFIG, type DomainNodeConfig } from "../config/portfolio";
import { nexusSound } from "../utils/sound";

interface Hero3DProps {
  onSelectDomain?: (targetSection: string) => void;
}

function CentralCore() {
  const plasmaRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (plasmaRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.06;
      plasmaRef.current.scale.setScalar(pulse);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.x = Math.sin(t * 0.45) * 0.18;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.2;
      wireRef.current.rotation.z += delta * 0.12;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.16;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.12;
    if (ring3Ref.current) ring3Ref.current.rotation.x += delta * 0.1;
  });

  return (
    <group>
      <Float speed={1.9} rotationIntensity={0.3} floatIntensity={0.4}>
        {/* Inner Pulsing Energy Core */}
        <mesh ref={plasmaRef}>
          <sphereGeometry args={[0.68, 32, 32]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#7c3aed"
            emissiveIntensity={1.6}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>

        {/* Metallic Dark Faceted Shell */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.22, 1]} />
          <meshStandardMaterial
            color="#0e0e1c"
            metalness={0.95}
            roughness={0.14}
            emissive="#4c1d95"
            emissiveIntensity={0.38}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Outer Holographic Geodesic Wireframe */}
        <mesh ref={wireRef} scale={1.4}>
          <icosahedronGeometry args={[1.22, 1]} />
          <meshBasicMaterial
            color="#06b6d4"
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>
      </Float>

      {/* Multi-Axis Holographic Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.5, 0.35, 0]}>
        <torusGeometry args={[2.35, 0.016, 16, 140]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.55} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.45, 0]}>
        <torusGeometry args={[2.95, 0.012, 16, 140]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.4} />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0.45, Math.PI / 3.5, 0.2]}>
        <torusGeometry args={[3.45, 0.008, 16, 140]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function DomainOrbitalNode({
  domain,
  onNavigate,
}: {
  domain: DomainNodeConfig;
  onNavigate: (target: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [beamEnd, setBeamEnd] = useState<[number, number, number]>([
    domain.orbitRadius,
    0,
    0,
  ]);

  useFrame((state) => {
    const t = state.clock.elapsedTime * domain.orbitSpeed + domain.angleOffset;
    const x = Math.cos(t) * domain.orbitRadius;
    const z = Math.sin(t) * domain.orbitRadius * 0.72;
    const y = Math.sin(t * 1.4) * 0.68;

    if (groupRef.current) {
      groupRef.current.position.set(x, y, z);
    }
    setBeamEnd([x, y, z]);

    if (meshRef.current) {
      const targetScale = hovered ? 1.5 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.14
      );
      meshRef.current.rotation.y += 0.025;
      meshRef.current.rotation.x += 0.01;
    }
  });

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  return (
    <>
      {/* Glowing Tether Beam from Core to Node */}
      <Line
        points={[
          [0, 0, 0],
          beamEnd,
        ]}
        color={domain.color}
        lineWidth={hovered ? 1.6 : 0.7}
        transparent
        opacity={hovered ? 0.65 : 0.18}
      />

      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            nexusSound.playHover();
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation();
            nexusSound.playClick();
            onNavigate(domain.targetSection);
          }}
        >
          <octahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial
            color={domain.color}
            emissive={domain.color}
            emissiveIntensity={hovered ? 1.5 : 0.65}
            metalness={0.8}
            roughness={0.18}
          />
        </mesh>

        <Html
          position={[0, 0.44, 0]}
          center
          distanceFactor={8}
          style={{ pointerEvents: "none" }}
        >
          <div
            className={`transition-all duration-200 ${
              hovered
                ? "w-52 border border-cyan-400/70 bg-[#080814]/95 p-3 shadow-[0_0_24px_rgba(6,182,212,0.35)]"
                : "border border-white/15 bg-[#080814]/75 px-2.5 py-1"
            } backdrop-blur-md`}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: domain.color }}
              />
              <span className="whitespace-nowrap font-mono text-[10px] font-semibold tracking-wider text-slate-100">
                {hovered ? domain.label.toUpperCase() : domain.shortLabel}
              </span>
            </div>
            {hovered && (
              <>
                <p className="mt-1 text-[11px] leading-snug text-slate-300">
                  {domain.description}
                </p>
                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-widest text-cyan-300">
                  Jump &rarr;
                </p>
              </>
            )}
          </div>
        </Html>
      </group>
    </>
  );
}

function InteractiveLightRig() {
  const { pointer } = useThree();
  const cyanLightRef = useRef<THREE.PointLight>(null);
  const violetLightRef = useRef<THREE.PointLight>(null);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    target.set(pointer.x * 5.5, pointer.y * 4.5, 4.2);
    if (cyanLightRef.current) {
      cyanLightRef.current.position.lerp(target, 0.08);
    }
    if (violetLightRef.current) {
      violetLightRef.current.position.set(-pointer.x * 4.5, -pointer.y * 3.5, 3.5);
    }
  });

  return (
    <>
      <pointLight
        ref={cyanLightRef}
        color="#38bdf8"
        intensity={24}
        distance={18}
      />
      <pointLight
        ref={violetLightRef}
        color="#a855f7"
        intensity={18}
        distance={16}
      />
    </>
  );
}

export function Hero3D({ onSelectDomain }: Hero3DProps) {
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmall = window.innerWidth < 640;

    let hasWebGL = true;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl") ||
            canvas.getContext("experimental-webgl"))
      );
    } catch {
      hasWebGL = false;
    }

    if (reduced || !hasWebGL || isSmall) {
      setUseFallback(true);
    }
  }, []);

  const handleNavigate = (targetSection: string) => {
    if (onSelectDomain) {
      onSelectDomain(targetSection);
      return;
    }
    document
      .querySelector(targetSection)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  if (useFallback) {
    return (
      <div className="relative flex h-[360px] w-full flex-col items-center justify-center border border-white/10 bg-[#080814]/85 p-6 backdrop-blur-xl sm:h-[440px]">
        <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-br from-violet-950/70 to-cyan-950/50 shadow-[0_0_60px_rgba(124,58,237,0.35)]">
          <div className="absolute h-28 w-28 rotate-45 border border-violet-400/45" />
          <div className="h-20 w-20 rotate-12 border border-cyan-400/60 bg-[#050508]/85" />
          <span className="absolute font-display text-xs font-bold tracking-[0.25em] text-cyan-300">
            NEXUS
          </span>
        </div>

        <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
          Tap Domain to Jump
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {PORTFOLIO_CONFIG.domains.map((domain) => (
            <button
              key={domain.id}
              type="button"
              onClick={() => handleNavigate(domain.targetSection)}
              className="border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
            >
              {domain.shortLabel}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[460px] w-full lg:h-[580px]">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.3, 7.6], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[6, 5, 5]} intensity={1.6} color="#a855f7" />
        <directionalLight
          position={[-5, -4, 4]}
          intensity={1.2}
          color="#06b6d4"
        />

        <Suspense fallback={null}>
          <InteractiveLightRig />
          <CentralCore />
          {PORTFOLIO_CONFIG.domains.map((domain) => (
            <DomainOrbitalNode
              key={domain.id}
              domain={domain}
              onNavigate={handleNavigate}
            />
          ))}
          <Stars
            radius={24}
            depth={30}
            count={900}
            factor={2.5}
            saturation={0.6}
            fade
            speed={0.5}
          />
          <Sparkles
            count={80}
            scale={9}
            size={1.8}
            speed={0.4}
            opacity={0.55}
            color="#38bdf8"
          />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.55}
          />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 border border-white/10 bg-[#050508]/75 px-3 py-1 backdrop-blur-md">
        <p className="whitespace-nowrap font-mono text-[10px] tracking-widest text-slate-400">
          DRAG TO ORBIT &bull; HOVER NODES &bull; CLICK TO JUMP
        </p>
      </div>
    </div>
  );
}
