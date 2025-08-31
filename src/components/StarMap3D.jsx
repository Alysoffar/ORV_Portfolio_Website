import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Torus, Octahedron, Stars, Text3D, OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

// Individual 3D World/Star
function World3D({ position, worldData, onClick }) {
  const meshRef = useRef();
  const ringRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += 0.005;
      ringRef.current.rotation.z += 0.008;
    }
  });

  const worldColors = {
    1: '#00ffff', // AI - Cyan
    2: '#00ff88', // Django - Green
    3: '#ff8800', // Cloud - Orange
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position} onClick={onClick}>
        {/* Main World Sphere */}
        <Sphere ref={meshRef} args={[1.5, 32, 32]}>
          <meshStandardMaterial 
            color={worldColors[worldData.id] || '#00ffff'}
            metalness={0.8}
            roughness={0.2}
            emissive={worldColors[worldData.id] || '#00ffff'}
            emissiveIntensity={0.3}
          />
        </Sphere>
        
        {/* Orbital Ring */}
        <Torus ref={ringRef} args={[2.5, 0.1, 8, 32]}>
          <meshBasicMaterial 
            color={worldColors[worldData.id] || '#00ffff'}
            transparent
            opacity={0.6}
          />
        </Torus>
        
        {/* Floating Crystals */}
        {[...Array(6)].map((_, i) => (
          <Octahedron 
            key={i}
            args={[0.2]}
            position={[
              Math.cos((i / 6) * Math.PI * 2) * 3,
              Math.sin((i / 6) * Math.PI * 2) * 3,
              Math.sin((i / 6) * Math.PI * 4) * 1
            ]}
          >
            <meshBasicMaterial 
              color={worldColors[worldData.id] || '#00ffff'}
              transparent
              opacity={0.8}
            />
          </Octahedron>
        ))}
      </group>
    </Float>
  );
}

// 3D Star Map Scene
const StarMap3D = ({ onWorldSelect }) => {
  const worlds = useMemo(() => [
    { id: 1, name: 'AI & Machine Learning', position: [-6, 2, 0] },
    { id: 2, name: 'Django Web Development', position: [0, -2, 2] },
    { id: 3, name: 'AWS Cloud', position: [6, 1, -1] },
  ], []);

  return (
    <div className="starmap-3d-container" style={{ width: '100%', height: '600px', margin: '2rem 0' }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#00ffff" />
        <pointLight position={[0, 20, 0]} intensity={0.6} color="#ff8800" />
        
        <Stars 
          radius={150} 
          depth={80} 
          count={2000} 
          factor={6} 
          saturation={0} 
          fade 
        />
        
        {worlds.map((world) => (
          <World3D 
            key={world.id}
            worldData={world}
            position={world.position}
            onClick={() => onWorldSelect(world.id)}
          />
        ))}
        
        {/* Constellation Lines */}
        <line>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={6}
              array={new Float32Array([
                -6, 2, 0,  // World 1
                0, -2, 2,  // World 2
                0, -2, 2,  // World 2
                6, 1, -1,  // World 3
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#00ffff" transparent opacity={0.5} />
        </line>
        
        <OrbitControls enableZoom={true} maxDistance={25} minDistance={10} />
      </Canvas>
    </div>
  );
};

export default StarMap3D;
