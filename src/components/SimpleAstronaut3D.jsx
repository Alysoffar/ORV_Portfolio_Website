import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Simple Floating Astronaut
function SimpleAstronaut() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* Simple Astronaut Body */}
      <Sphere args={[0.8, 16, 16]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#ffffff" />
      </Sphere>
      
      {/* Simple Helmet */}
      <Sphere args={[0.9, 16, 16]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#00ffff" 
          transparent 
          opacity={0.3}
        />
      </Sphere>
    </group>
  );
}

// Simple 3D Scene with Error Boundary
const SimpleAstronaut3DScene = () => {
  return (
    <div className="simple-astronaut-3d" style={{ width: '100%', height: '400px', marginBottom: '2rem' }}>
      <Suspense fallback={<div style={{color: '#00ffff', textAlign: 'center', padding: '2rem'}}>Loading 3D Scene...</div>}>
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
          
          <Stars 
            radius={100} 
            depth={50} 
            count={1000} 
            factor={4} 
            saturation={0} 
            fade 
          />
          
          <SimpleAstronaut />
          
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default SimpleAstronaut3DScene;
