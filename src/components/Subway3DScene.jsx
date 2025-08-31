import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Cylinder, Plane, Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// 3D Subway Car Interior
function SubwayCar3D() {
  const trainRef = useRef();
  
  useFrame((state) => {
    if (trainRef.current) {
      // Gentle swaying motion
      trainRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
      trainRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={trainRef}>
      {/* Subway Car Body */}
      <Box args={[12, 3, 6]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#2a2a3e"
          metalness={0.8}
          roughness={0.3}
        />
      </Box>
      
      {/* Windows */}
      {[-4, -2, 0, 2, 4].map((x, i) => (
        <Plane key={i} args={[1.5, 2]} position={[x, 1, 3.01]} rotation={[0, 0, 0]}>
          <meshBasicMaterial 
            color="#001133"
            transparent
            opacity={0.7}
          />
        </Plane>
      ))}
      
      {/* Seats */}
      {[-3, -1, 1, 3].map((x, i) => (
        <Box key={i} args={[1, 0.8, 1.2]} position={[x, -1, 2]}>
          <meshStandardMaterial color="#4a4a6a" />
        </Box>
      ))}
      
      {/* Handrails */}
      {[-2, 0, 2].map((x, i) => (
        <Cylinder key={i} args={[0.05, 0.05, 2.5]} position={[x, 1.5, 0]}>
          <meshStandardMaterial color="#666666" metalness={1} roughness={0.2} />
        </Cylinder>
      ))}
      
      {/* Floor */}
      <Plane args={[12, 6]} position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#333344" />
      </Plane>
    </group>
  );
}

// Moving Tunnel Lights
function TunnelLights() {
  const lightsRef = useRef();
  
  useFrame((state) => {
    if (lightsRef.current) {
      lightsRef.current.position.z = ((state.clock.elapsedTime * 5) % 20) - 10;
    }
  });

  return (
    <group ref={lightsRef}>
      {[...Array(10)].map((_, i) => (
        <pointLight
          key={i}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10,
            i * 4 - 20
          ]}
          color="#ffaa00"
          intensity={0.5}
          distance={10}
        />
      ))}
    </group>
  );
}

// 3D Subway Scene
const Subway3DScene = () => {
  return (
    <div className="subway-3d-container" style={{ width: '100%', height: '400px', marginTop: '2rem' }}>
      <Canvas camera={{ position: [8, 4, 8], fov: 70 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[0, 5, 0]} intensity={0.8} color="#ffffff" />
        <pointLight position={[10, 2, 5]} intensity={0.6} color="#00ffff" />
        
        <Stars 
          radius={200} 
          depth={100} 
          count={500} 
          factor={3} 
          saturation={0} 
          fade 
        />
        
        <SubwayCar3D />
        <TunnelLights />
        
        {/* Tunnel Walls */}
        {[...Array(8)].map((_, i) => (
          <Cylinder 
            key={i}
            args={[15, 15, 2, 32, 1, true]} 
            position={[0, 0, i * 4 - 16]}
          >
            <meshStandardMaterial 
              color="#111122"
              side={THREE.BackSide}
              transparent
              opacity={0.8}
            />
          </Cylinder>
        ))}
        
        <OrbitControls enableZoom={true} maxDistance={20} minDistance={5} />
      </Canvas>
    </div>
  );
};

export default Subway3DScene;
