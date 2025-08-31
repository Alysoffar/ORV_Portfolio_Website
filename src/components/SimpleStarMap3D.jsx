import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Torus, Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Simple 3D World
function SimpleWorld({ position, worldData, onClick }) {
  const meshRef = useRef();
  const ringRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += 0.005;
    }
  });

  const worldColors = {
    1: '#00ffff', // AI - Cyan
    2: '#00ff88', // Django - Green
    3: '#ff8800', // Cloud - Orange
  };

  return (
    <group position={position} onClick={onClick}>
      {/* Main World Sphere */}
      <Sphere ref={meshRef} args={[1.5, 16, 16]}>
        <meshStandardMaterial 
          color={worldColors[worldData.id] || '#00ffff'}
          emissive={worldColors[worldData.id] || '#00ffff'}
          emissiveIntensity={0.2}
        />
      </Sphere>
      
      {/* Simple Ring */}
      <Torus ref={ringRef} args={[2.5, 0.1, 8, 16]}>
        <meshBasicMaterial 
          color={worldColors[worldData.id] || '#00ffff'}
          transparent
          opacity={0.6}
        />
      </Torus>
    </group>
  );
}

// Simple Star Map
const SimpleStarMap3D = ({ onWorldSelect }) => {
  const worlds = useMemo(() => [
    { id: 1, name: 'AI & Machine Learning', position: [-6, 2, 0] },
    { id: 2, name: 'Django Web Development', position: [0, -2, 2] },
    { id: 3, name: 'AWS Cloud', position: [6, 1, -1] },
  ], []);

  return (
    <div className="simple-starmap-3d" style={{ width: '100%', height: '600px', margin: '2rem 0' }}>
      <Suspense fallback={<div style={{color: '#00ffff', textAlign: 'center', padding: '2rem'}}>Loading Star Map...</div>}>
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
          
          <Stars 
            radius={150} 
            depth={80} 
            count={2000} 
            factor={6} 
            saturation={0} 
            fade 
          />
          
          {worlds.map((world) => (
            <SimpleWorld 
              key={world.id}
              worldData={world}
              position={world.position}
              onClick={() => onWorldSelect(world.id)}
            />
          ))}
          
          <OrbitControls enableZoom={true} maxDistance={25} minDistance={10} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default SimpleStarMap3D;
