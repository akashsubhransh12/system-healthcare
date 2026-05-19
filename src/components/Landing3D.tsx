import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function DNAHelix({ position = [0, 0, 0] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const count = 20;
  
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i < count; i++) {
        const y = (i - count / 2) * 0.4;
        const angle = i * 0.5;
        p.push({ x: Math.cos(angle), y, z: Math.sin(angle), angle });
    }
    return p;
  }, [count]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {points.map((p, i) => (
        <group key={i}>
          {/* Strand 1 */}
          <mesh position={[p.x, p.y, p.z]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
          </mesh>
          {/* Strand 2 */}
          <mesh position={[-p.x, p.y, -p.z]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.5} />
          </mesh>
          {/* Connecting bar */}
          <mesh position={[0, p.y, 0]} rotation={[0, 0, Math.PI / 2]}>
             <cylinderGeometry args={[0.02, 0.02, p.x * 2]} />
             <meshStandardMaterial color="#ffffff" opacity={0.3} transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FloatingCells() {
    return (
        <>
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <Sphere args={[1, 32, 32]} position={[-4, 2, -2]}>
                    <MeshDistortMaterial color="#60a5fa" speed={3} distort={0.4} radius={1} />
                </Sphere>
            </Float>
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
                <Sphere args={[0.8, 32, 32]} position={[4, -2, -5]}>
                    <MeshDistortMaterial color="#f87171" speed={2} distort={0.5} radius={1} />
                </Sphere>
            </Float>
        </>
    );
}

export default function Landing3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <DNAHelix position={[0, 0, 0]} />
        <FloatingCells />
      </Canvas>
    </div>
  );
}
