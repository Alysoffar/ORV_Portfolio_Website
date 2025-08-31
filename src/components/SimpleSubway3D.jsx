import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Cylinder, Plane, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Simple Subway Car
function SimpleSubwayCar() {
  const trainRef = useRef();
  
  useFrame((state) => {
    if (trainRef.current) {
      // Gentle swaying motion
      trainRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.01;
    }
  });

  return (
    <group ref={trainRef}>
      {/* Subway Car Body */}
      <Box args={[8, 2.5, 4]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#2a2a3e" />
      </Box>
      
      {/* Simple Windows */}
      <Plane args={[1.5, 1.5]} position={[-2, 0.5, 2.01]}>
        <meshBasicMaterial color="#001133" />
      </Plane>
      <Plane args={[1.5, 1.5]} position={[0, 0.5, 2.01]}>
        <meshBasicMaterial color="#001133" />
      </Plane>
      <Plane args={[1.5, 1.5]} position={[2, 0.5, 2.01]}>
        <meshBasicMaterial color="#001133" />
      </Plane>
      
      {/* Simple Seats */}
      <Box args={[0.8, 0.6, 1]} position={[-2, -0.8, 1.5]}>
        <meshStandardMaterial color="#4a4a6a" />
      </Box>
      <Box args={[0.8, 0.6, 1]} position={[2, -0.8, 1.5]}>
        <meshStandardMaterial color="#4a4a6a" />
      </Box>
      
      {/* Floor */}
      <Plane args={[8, 4]} position={[0, -1.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#333344" />
      </Plane>
    </group>
  );
}

// Simple Subway Scene
const SimpleSubway3D = () => {
  return (
    <div className="simple-subway-3d" style={{ width: '100%', height: '300px', marginTop: '1rem' }}>
      <Suspense fallback={<div style={{color: '#00ffff', textAlign: 'center', padding: '1rem'}}>Loading Subway...</div>}>
        <Canvas camera={{ position: [6, 3, 6], fov: 60 }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[0, 4, 0]} intensity={0.8} color="#ffffff" />
          <pointLight position={[5, 2, 3]} intensity={0.6} color="#00ffff" />
          
          <SimpleSubwayCar />
          
          <OrbitControls enableZoom={true} maxDistance={15} minDistance={3} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default SimpleSubway3D;
