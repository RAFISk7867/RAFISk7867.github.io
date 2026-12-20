import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';

function OrbitalRing({
  radius,
  tube,
  color,
  emissive,
  trailColor,
  emissiveIntensity = 1,
  opacity = 0.9,
  rotation,
  speed = 0.3,
  nodes = [],
  reducedMotion,
  hovered,
}) {
  const spinRef = useRef();

  useFrame((_, rawDelta) => {
    if (!spinRef.current || reducedMotion) return;
    const delta = Math.min(rawDelta, 0.05);
    const boost = hovered ? 1.45 : 1;
    spinRef.current.rotation.z += delta * speed * boost;
  });

  const dir = speed >= 0 ? -1 : 1;

  return (
    <group rotation={rotation}>
      <group ref={spinRef}>
        {/* Primary metallic ring */}
        <mesh>
          <torusGeometry args={[radius, tube, 12, 112]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={hovered ? emissiveIntensity * 1.25 : emissiveIntensity}
            transparent={opacity < 1}
            opacity={opacity}
            roughness={0.18}
            metalness={0.95}
          />
        </mesh>

        {/* Luminous traveling nodes + fading light-trail arcs */}
        {nodes.map((node, i) => {
          const x = Math.cos(node.angle) * radius;
          const y = Math.sin(node.angle) * radius;
          const trailArc = node.trailArc || 0.72;
          const arcRotZ = dir < 0 ? node.angle - trailArc : node.angle;
          return (
            <group key={i}>
              <mesh rotation={[0, 0, arcRotZ]}>
                <torusGeometry args={[radius, tube * 2.1, 8, 28, trailArc]} />
                <meshBasicMaterial
                  color={trailColor || node.color}
                  transparent
                  opacity={hovered ? 0.52 : 0.34}
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
              <group position={[x, y, 0]}>
                <mesh>
                  <sphereGeometry args={[node.size, 16, 16]} />
                  <meshBasicMaterial color={node.color} />
                </mesh>
                <mesh>
                  <sphereGeometry args={[node.size * 2.5, 12, 12]} />
                  <meshBasicMaterial
                    color={node.color}
                    transparent
                    opacity={hovered ? 0.36 : 0.24}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                  />
                </mesh>
              </group>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function BreathingWireSphere({ isMobile, reducedMotion, hovered }) {
  const meshRef = useRef();

  const { geometry, basePositions } = useMemo(() => {
    const segs = isMobile ? 1 : 2;
    const geo = new THREE.IcosahedronGeometry(1.98, segs);
    const pos = geo.attributes.position.array.slice();
    return { geometry: geo, basePositions: pos };
  }, [isMobile]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, rawDelta) => {
    if (!meshRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const speed = reducedMotion ? 0.05 : 1;

    meshRef.current.rotation.y += delta * 0.14 * speed * (hovered ? 1.4 : 1);
    meshRef.current.rotation.x -= delta * 0.07 * speed;

    if (reducedMotion) return;
    // Subtle organic breathing deformation
    const attr = geometry.attributes.position;
    const arr = attr.array;
    const amp = hovered ? 0.068 : 0.042;
    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePositions[i];
      const by = basePositions[i + 1];
      const bz = basePositions[i + 2];
      const wave =
        Math.sin(t * 1.4 + bx * 1.8 + by * 1.3) * Math.cos(t * 1.1 + bz * 1.6);
      const factor = 1 + wave * amp;
      arr[i] = bx * factor;
      arr[i + 1] = by * factor;
      arr[i + 2] = bz * factor;
    }
    attr.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshBasicMaterial
        color={hovered ? '#faf1d6' : '#a78bfa'}
        wireframe
        transparent
        opacity={hovered ? 0.36 : 0.22}
        depthWrite={false}
      />
    </mesh>
  );
}

function CoreSculpture({ isMobile, reducedMotion, mouseRef }) {
  const groupRef = useRef();
  const innerRef = useRef();
  const innerWireRef = useRef();
  const knotRef = useRef();
  const entranceRef = useRef(reducedMotion ? 1 : 0);
  const [hovered, setHovered] = useState(false);

  const innerWire = useMemo(() => {
    const innerBase = new THREE.IcosahedronGeometry(1.48, 1);
    const innerEdges = new THREE.EdgesGeometry(innerBase);
    innerBase.dispose();
    return innerEdges;
  }, []);

  useEffect(() => () => innerWire.dispose(), [innerWire]);

  useFrame((state, rawDelta) => {
    if (!groupRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const vh = Math.max(window.innerHeight, 1);
    const maxScroll = Math.max(document.documentElement.scrollHeight - vh, vh);
    const scrollY = window.scrollY;
    const heroBlend = THREE.MathUtils.clamp(scrollY / (vh * 0.72), 0, 1);
    const pageProgress = THREE.MathUtils.clamp(scrollY / maxScroll, 0, 1);
    const smoothBlend = heroBlend * heroBlend * (3 - 2 * heroBlend);
    const speed = reducedMotion ? 0.06 : 1;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    entranceRef.current = THREE.MathUtils.lerp(entranceRef.current, 1, delta * 2.1);
    const e = 1 - Math.pow(1 - entranceRef.current, 3);

    const targetRotY = mx * 0.54 + pageProgress * Math.PI * 2.4 - (1 - e) * 1.4;
    const targetRotX = -my * 0.34 + Math.sin(pageProgress * Math.PI * 3) * 0.28 + (1 - e) * 0.45;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      delta * 3.5
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      delta * 3.5
    );

    const breathe = reducedMotion ? 1 : 1 + Math.sin(t * 1.6) * 0.02;
    const hoverScale = hovered ? 1.07 : 1;
    const baseScale = isMobile ? 0.88 : 1.08;
    const introScale = THREE.MathUtils.lerp(0.3, 1, e);
    const sectionScale = THREE.MathUtils.lerp(1, isMobile ? 0.84 : 0.94, smoothBlend);
    const targetScale = baseScale * hoverScale * introScale * breathe * sectionScale;
    const nextScale = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      Math.max(targetScale, 0.25),
      delta * 4.5
    );
    groupRef.current.scale.setScalar(nextScale);

    const targetX = THREE.MathUtils.lerp(isMobile ? 0 : 2.15, 0, smoothBlend);
    const targetY = THREE.MathUtils.lerp(
      isMobile ? 0.35 : 0.08,
      reducedMotion ? 0 : Math.sin(pageProgress * Math.PI * 4) * 0.18,
      smoothBlend
    );
    const targetZ = -(1 - e) * 3.4 - smoothBlend * 1.5;

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      delta * 3.2
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      delta * 3.2
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      delta * 3.2
    );

    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.34 * speed * (hovered ? 1.35 : 1);
      innerRef.current.rotation.z += delta * 0.16 * speed;
    }

    if (innerWireRef.current) {
      innerWireRef.current.rotation.y -= delta * 0.24 * speed;
      innerWireRef.current.rotation.x += delta * 0.14 * speed;
    }

    if (knotRef.current) {
      knotRef.current.rotation.x -= delta * 0.24 * speed;
      knotRef.current.rotation.y += delta * 0.38 * speed * (hovered ? 1.3 : 1);
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.9}
      rotationIntensity={reducedMotion ? 0 : 0.24}
      floatIntensity={reducedMotion ? 0 : 0.48}
    >
      <group
        ref={groupRef}
        position={[isMobile ? 0 : 2.15, isMobile ? 0.35 : 0.08, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Inner glowing royal amethyst-obsidian AI intelligence core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.02, 3]} />
          <meshPhysicalMaterial
            color="#170c2b"
            emissive={hovered ? '#9333ea' : '#4c1d95'}
            emissiveIntensity={hovered ? 1.45 : 0.88}
            metalness={0.58}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.07}
            iridescence={1}
            iridescenceIOR={1.45}
            reflectivity={1}
          />
        </mesh>

        {/* Sculptural champagne-gold torus-knot neural core */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.32, 0.023, 128, 16, 2, 3]} />
          <meshStandardMaterial
            color="#f5d98e"
            emissive="#d4af37"
            emissiveIntensity={hovered ? 1.8 : 1.18}
            metalness={0.95}
            roughness={0.15}
            transparent
            opacity={0.9}
          />
        </mesh>

        {/* Inner counter-rotating champagne lattice */}
        <lineSegments ref={innerWireRef} geometry={innerWire}>
          <lineBasicMaterial color="#e8c87a" transparent opacity={hovered ? 0.62 : 0.42} />
        </lineSegments>

        {/* Outer translucent refractive amethyst aura shell */}
        <mesh>
          <icosahedronGeometry args={[1.66, 2]} />
          <meshPhysicalMaterial
            color="#7c3aed"
            transparent
            opacity={0.1}
            roughness={0.08}
            metalness={0.2}
          />
        </mesh>

        {/* Organic breathing wireframe AI shell */}
        <BreathingWireSphere
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          hovered={hovered}
        />

        {/* Orbital Ring 1 — Champagne Gold with luminous trail arcs */}
        <OrbitalRing
          radius={2.36}
          tube={0.016}
          color="#f3e1a6"
          emissive="#d4af37"
          trailColor="#faf1d6"
          emissiveIntensity={1.15}
          rotation={[Math.PI * 0.42, 0.32, 0]}
          speed={0.42}
          reducedMotion={reducedMotion}
          hovered={hovered}
          nodes={[
            { angle: 0, size: 0.068, color: '#faf1d6', trailArc: 0.85 },
            { angle: Math.PI, size: 0.048, color: '#e8c87a', trailArc: 0.65 },
          ]}
        />

        {/* Orbital Ring 2 — Deep Violet with luminous purple trail arcs */}
        <OrbitalRing
          radius={2.78}
          tube={0.012}
          color="#c4b5fd"
          emissive="#8b5cf6"
          trailColor="#c084fc"
          emissiveIntensity={0.98}
          opacity={0.9}
          rotation={[Math.PI * 0.34, -0.45, 0.2]}
          speed={-0.28}
          reducedMotion={reducedMotion}
          hovered={hovered}
          nodes={[
            { angle: Math.PI * 0.5, size: 0.056, color: '#c084fc', trailArc: 0.78 },
            { angle: Math.PI * 1.5, size: 0.042, color: '#f3e1a6', trailArc: 0.55 },
          ]}
        />

        {/* Orbital Ring 3 — Burnished Gold */}
        <OrbitalRing
          radius={3.18}
          tube={0.008}
          color="#e8c87a"
          emissive="#b89128"
          trailColor="#f3e1a6"
          emissiveIntensity={0.82}
          opacity={0.6}
          rotation={[Math.PI * 0.56, Math.PI * 0.22, 0]}
          speed={0.19}
          reducedMotion={reducedMotion}
          hovered={hovered}
          nodes={[
            { angle: Math.PI * 0.25, size: 0.044, color: '#faf1d6', trailArc: 0.6 },
            { angle: Math.PI * 1.25, size: 0.036, color: '#d8b4fe', trailArc: 0.48 },
          ]}
        />

        {/* Orbital Ring 4 — Soft Amethyst Telemetry */}
        <OrbitalRing
          radius={3.52}
          tube={0.005}
          color="#a855f7"
          emissive="#7e22ce"
          trailColor="#d8b4fe"
          emissiveIntensity={0.64}
          opacity={0.32}
          rotation={[Math.PI * 0.16, Math.PI * 0.62, 0.5]}
          speed={-0.12}
          reducedMotion={reducedMotion}
          hovered={hovered}
          nodes={[{ angle: Math.PI * 0.85, size: 0.038, color: '#e8c87a', trailArc: 0.52 }]}
        />

        {/* Layered depth point lights */}
        <pointLight color="#9333ea" intensity={hovered ? 22 : 12.5} distance={10} decay={2} />
        <pointLight
          color="#e8c87a"
          intensity={hovered ? 16 : 8}
          distance={9}
          decay={2}
          position={[1.5, 1.2, 1]}
        />
      </group>
    </Float>
  );
}

function NeuralUniverse({ count = 420, isMobile, reducedMotion, mouseRef }) {
  const pointsRef = useRef();
  const linesRef = useRef();

  const { positions, colors, lineGeometry } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#e8c87a'),
      new THREE.Color('#faf1d6'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#c084fc'),
    ];
    for (let i = 0; i < count; i++) {
      const r = 4.2 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 2.2;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const sample = isMobile ? 28 : 54;
    const lineVerts = [];
    const maxDistSq = 2.9 * 2.9;
    for (let i = 0; i < sample; i++) {
      for (let j = i + 1; j < sample; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxDistSq) {
          lineVerts.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
          lineVerts.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));

    return { positions: pos, colors: col, lineGeometry: geo };
  }, [count, isMobile]);

  useEffect(() => () => lineGeometry.dispose(), [lineGeometry]);

  useFrame((state, rawDelta) => {
    if (reducedMotion) return;
    const delta = Math.min(rawDelta, 0.05);
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        -mouseRef.current.y * 0.08,
        delta * 1.5
      );
    }
    if (linesRef.current) {
      linesRef.current.rotation.y += delta * 0.025;
      linesRef.current.rotation.x = THREE.MathUtils.lerp(
        linesRef.current.rotation.x,
        -mouseRef.current.y * 0.08,
        delta * 1.5
      );
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          vertexColors
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#8b5cf6" transparent opacity={0.14} depthWrite={false} />
      </lineSegments>
    </>
  );
}

function CameraRig({ isMobile, mouseRef }) {
  const { camera } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const vh = Math.max(window.innerHeight, 1);
    const heroBlend = THREE.MathUtils.clamp(window.scrollY / (vh * 0.72), 0, 1);
    const smoothBlend = heroBlend * heroBlend * (3 - 2 * heroBlend);
    const baseZ = isMobile ? 9.5 + smoothBlend * 0.8 : 7.6 + smoothBlend * 1.05;
    targetVec.set(
      mouseRef.current.x * 0.48,
      mouseRef.current.y * 0.24,
      baseZ
    );
    camera.position.lerp(targetVec, delta * 2.5);
    const lookAtX = THREE.MathUtils.lerp(isMobile ? 0 : 0.72, 0, smoothBlend);
    camera.lookAt(lookAtX, 0, 0);
  });

  return null;
}

function StaticHeroFallback() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-700/24 via-purple-600/18 to-amber-400/14 blur-[95px]" />
      <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-300/22" />
    </div>
  );
}

export function HeroScene({ isMobile = false, reducedMotion = false }) {
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isMobile) return undefined;
    const handleMove = (e) => {
      mouseRef.current.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      mouseRef.current.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [isMobile]);

  return (
    <CanvasErrorBoundary fallback={<StaticHeroFallback />}>
      <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          camera={{ position: [0, 0, isMobile ? 9.5 : 7.6], fov: 42, near: 0.1, far: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'none' }}
        >
          <fog attach="fog" args={['#050408', 11.5, 26]} />

          <ambientLight intensity={0.44} color="#faf1d6" />
          <directionalLight position={[6, 5, 6]} intensity={2.6} color="#f3e1a6" />
          <directionalLight position={[-6, -3, 3]} intensity={1.7} color="#a855f7" />
          <pointLight position={[2, 3, 2]} intensity={7.2} color="#e8c87a" distance={12} decay={2} />

          <CoreSculpture
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            mouseRef={mouseRef}
          />
          <NeuralUniverse
            count={isMobile ? 160 : 480}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            mouseRef={mouseRef}
          />
          {!reducedMotion && (
            <Sparkles
              count={isMobile ? 32 : 80}
              scale={[12, 7.5, 5]}
              size={2.1}
              speed={0.34}
              opacity={0.58}
              color="#f3e1a6"
            />
          )}
          <CameraRig isMobile={isMobile} mouseRef={mouseRef} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
