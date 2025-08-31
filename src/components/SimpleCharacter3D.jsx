import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Box, Cylinder, Stars, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Simple Kim Dokja
function SimpleKimDokja() {
  const bodyRef = useRef();
  
  useFrame((state) => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <group ref={bodyRef} position={[0, 0, 0]}>
      {/* Body */}
      <Cylinder args={[0.4, 0.5, 1.8]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#2c2c54" />
      </Cylinder>
      
      {/* Head */}
      <Sphere args={[0.35]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#ffddbb" />
      </Sphere>
      
      {/* Simple Book */}
      <Box args={[0.15, 0.25, 0.03]} position={[0.6, 0.8, 0.3]}>
        <meshStandardMaterial color="#ffffff" />
      </Box>
      
      {/* Simple Aura */}
      <Sphere args={[2]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#00ffff" transparent opacity={0.1} />
      </Sphere>
    </group>
  );
}

// Simple Han Sooyoung
function SimpleHanSooyoung() {
  const bodyRef = useRef();
  
  useFrame((state) => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
    }
  });

  return (
    <group ref={bodyRef} position={[0, 0, 0]}>
      {/* Body */}
      <Cylinder args={[0.35, 0.45, 1.6]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a472a" />
      </Cylinder>
      
      {/* Head */}
      <Sphere args={[0.33]} position={[0, 1.1, 0]}>
        <meshStandardMaterial color="#ffddbb" />
      </Sphere>
      
      {/* Simple Laptop */}
      <Box args={[0.4, 0.02, 0.3]} position={[0.6, 0.6, 0.2]}>
        <meshStandardMaterial color="#333333" />
      </Box>
      
      {/* Simple Aura */}
      <Sphere args={[2]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#00ff88" transparent opacity={0.1} />
      </Sphere>
    </group>
  );
}

// Simple Sun Wukong
function SimpleSunWukong() {
  const bodyRef = useRef();
  
  useFrame((state) => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.3;
    }
  });

  return (
    <group ref={bodyRef} position={[0, 0, 0]}>
      {/* Body */}
      <Cylinder args={[0.4, 0.5, 1.7]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#ff8800" />
      </Cylinder>
      
      {/* Head */}
      <Sphere args={[0.35]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#ffcc88" />
      </Sphere>
      
      {/* Simple Crown */}
      <Cylinder args={[0.4, 0.35, 0.2]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#ffdd00" />
      </Cylinder>
      
      {/* Simple Staff */}
      <Cylinder args={[0.05, 0.05, 3]} position={[1.2, 0.5, 0]}>
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>
      
      {/* Simple Aura */}
      <Sphere args={[2.2]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#ff8800" transparent opacity={0.08} />
      </Sphere>
    </group>
  );
}

// Simple Character Scene
const SimpleCharacter3DScene = ({ worldId }) => {
  const renderCharacter = () => {
    switch (worldId) {
      case 1:
        return <SimpleKimDokja />;
      case 2:
        return <SimpleHanSooyoung />;
      case 3:
        return <SimpleSunWukong />;
      default:
        return <SimpleKimDokja />;
    }
  };

  return (
    <div className="simple-character-3d" style={{ width: '100%', height: '400px', margin: '1rem 0' }}>
      <Suspense fallback={<div style={{color: '#00ffff', textAlign: 'center', padding: '2rem'}}>Loading Character...</div>}>
        <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
          <pointLight position={[-5, 5, 5]} intensity={0.8} color="#00ffff" />
          
          <Stars 
            radius={100} 
            depth={50} 
            count={500} 
            factor={4} 
            saturation={0} 
            fade 
          />
          
          {renderCharacter()}
          
          <OrbitControls enableZoom={true} maxDistance={12} minDistance={4} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default SimpleCharacter3DScene;
