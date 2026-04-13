import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";

/* ========== PARTICLE FIELD ========== */
function ParticleField({ count = 500 }) {
  const mesh = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#8b5cf6"),
      new THREE.Color("#14b8a6"),
      new THREE.Color("#06b6d4"),
      new THREE.Color("#6366f1"),
    ];
    for (let i = 0; i < count; i++) {
      const c = palette[Math.floor(Math.random() * palette.length)];
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.03;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

/* ========== 3D HAND ========== */
function HandModel() {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.4;
      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
      groupRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.7) * 0.1;
    }
  });

  const fingerData = [
    { pos: [0, 0.7, 0], rotZ: 0, length: 0.5, segments: 3 }, // middle
    { pos: [-0.25, 0.65, 0], rotZ: 0.15, length: 0.45, segments: 3 }, // index
    { pos: [0.25, 0.6, 0], rotZ: -0.15, length: 0.42, segments: 3 }, // ring
    { pos: [0.45, 0.45, 0], rotZ: -0.3, length: 0.35, segments: 3 }, // pinky
    { pos: [-0.5, 0.2, 0.1], rotZ: 0.8, length: 0.3, segments: 2 }, // thumb
  ];

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} scale={1.5}>
        {/* Palm */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.9, 0.9, 0.2, 4, 4, 2]} />
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={0.15}
            wireframe
          />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.85, 0.85, 0.18]} />
          <meshStandardMaterial color="#14b8a6" transparent opacity={0.06} />
        </mesh>

        {/* Fingers */}
        {fingerData.map((finger, fi) => (
          <group key={fi} position={finger.pos} rotation={[0, 0, finger.rotZ]}>
            {Array.from({ length: finger.segments }).map((_, si) => (
              <group
                key={si}
                position={[0, si * (finger.length / finger.segments), 0]}
              >
                <mesh>
                  <capsuleGeometry
                    args={[0.06, finger.length / finger.segments - 0.06, 4, 8]}
                  />
                  <meshStandardMaterial
                    color="#8b5cf6"
                    transparent
                    opacity={0.2}
                    wireframe
                  />
                </mesh>
                {/* Joint dot */}
                <mesh position={[0, finger.length / finger.segments / 2, 0]}>
                  <sphereGeometry args={[0.04, 8, 8]} />
                  <meshStandardMaterial
                    color="#14b8a6"
                    emissive="#14b8a6"
                    emissiveIntensity={1.5}
                  />
                </mesh>
              </group>
            ))}
          </group>
        ))}

        {/* Wrist */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.35, 0.4, 0.2, 8]} />
          <meshStandardMaterial
            color="#6366f1"
            transparent
            opacity={0.12}
            wireframe
          />
        </mesh>
      </group>
    </Float>
  );
}

/* ========== NEURAL CONNECTIONS ========== */
function NeuralConnections({ count = 30 }) {
  const linesRef = useRef();

  const { positions: linePositions } = useMemo(() => {
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      positions[i * 6] = (Math.random() - 0.5) * 6;
      positions[i * 6 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 6 + 2] = (Math.random() - 0.5) * 6;
      positions[i * 6 + 3] = (Math.random() - 0.5) * 6;
      positions[i * 6 + 4] = (Math.random() - 0.5) * 6;
      positions[i * 6 + 5] = (Math.random() - 0.5) * 6;
    }
    return { positions };
  }, [count]);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count * 2}
          array={linePositions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#8b5cf6" transparent opacity={0.08} />
    </lineSegments>
  );
}

/* ========== MAIN CANVAS ========== */
export default function ThreeCanvas({ showHand = true }) {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#8b5cf6" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#14b8a6" />
        <directionalLight position={[0, 5, 3]} intensity={0.3} />

        <ParticleField count={600} />
        <NeuralConnections count={25} />
        {showHand && <HandModel />}
        <Stars
          radius={100}
          depth={50}
          count={1000}
          factor={3}
          fade
          speed={0.5}
        />
      </Canvas>
    </div>
  );
}
