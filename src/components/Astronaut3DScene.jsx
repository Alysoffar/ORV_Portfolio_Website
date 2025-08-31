import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Stars, Text3D, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// 3D Floating Astronaut
function FloatingAstronaut() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      {/* Astronaut Body */}
      <Sphere args={[0.8, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#ffffff" metalness={0.7} roughness={0.3} />
      </Sphere>
      
      {/* Helmet */}
      <Sphere args={[0.9, 32, 32]} position={[0, 0, 0]}>
        <meshPhysicalMaterial 
          color="#00ffff" 
          transparent 
          opacity={0.3}
          transmission={0.8}
          roughness={0.1}
        />
      </Sphere>
      
      {/* Helmet Glow */}
      <Sphere args={[1.1, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#00ffff" 
          transparent 
          opacity={0.1}
        />
      </Sphere>
    </group>
  );
}

// 3D Greeting Scene
const Astronaut3DScene = () => {
  return (
    <div className="astronaut-3d-container" style={{ width: '100%', height: '400px', marginBottom: '2rem' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
        
        <Stars 
          radius={100} 
          depth={50} 
          count={1000} 
          factor={4} 
          saturation={0} 
          fade 
        />
        
        <FloatingAstronaut />
        
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default Astronaut3DScene;
