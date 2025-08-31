import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Cylinder, Box, Torus, Cone, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

// Humanoid Astronaut (Yoo Joonghyuk inspired)
function HumanoidAstronaut() {
  const bodyRef = useRef();
  const headRef = useRef();
  const armRefs = [useRef(), useRef()];
  const legRefs = [useRef(), useRef()];
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Gentle floating animation
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(time * 0.5) * 0.2;
      bodyRef.current.rotation.z = Math.sin(time * 0.3) * 0.05;
    }
    
    // Head movement
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(time * 0.4) * 0.1;
    }
    
    // Arm movement
    armRefs.forEach((armRef, i) => {
      if (armRef.current) {
        armRef.current.rotation.x = Math.sin(time * 0.6 + i * Math.PI) * 0.1;
      }
    });
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Body */}
      <group ref={bodyRef}>
        <Cylinder args={[0.6, 0.8, 2]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#e8e8e8" metalness={0.7} roughness={0.3} />
        </Cylinder>
        
        {/* Chest Details */}
        <Box args={[0.4, 0.3, 0.1]} position={[0, 0.3, 0.65]}>
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.3} />
        </Box>
      </group>
      
      {/* Head */}
      <Sphere ref={headRef} args={[0.5]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#ffddcc" />
      </Sphere>
      
      {/* Helmet */}
      <Sphere args={[0.65]} position={[0, 1.5, 0]}>
        <meshPhysicalMaterial 
          color="#00ffff"
          transparent
          opacity={0.3}
          transmission={0.8}
          roughness={0.1}
          metalness={0.1}
        />
      </Sphere>
      
      {/* Arms */}
      <Cylinder ref={armRefs[0]} args={[0.15, 0.15, 1.5]} position={[-1, 0.2, 0]} rotation={[0, 0, Math.PI / 4]}>
        <meshStandardMaterial color="#e8e8e8" metalness={0.7} roughness={0.3} />
      </Cylinder>
      <Cylinder ref={armRefs[1]} args={[0.15, 0.15, 1.5]} position={[1, 0.2, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <meshStandardMaterial color="#e8e8e8" metalness={0.7} roughness={0.3} />
      </Cylinder>
      
      {/* Legs */}
      <Cylinder ref={legRefs[0]} args={[0.2, 0.2, 1.8]} position={[-0.3, -1.4, 0]}>
        <meshStandardMaterial color="#e8e8e8" metalness={0.7} roughness={0.3} />
      </Cylinder>
      <Cylinder ref={legRefs[1]} args={[0.2, 0.2, 1.8]} position={[0.3, -1.4, 0]}>
        <meshStandardMaterial color="#e8e8e8" metalness={0.7} roughness={0.3} />
      </Cylinder>
      
      {/* Jetpack */}
      <Box args={[0.8, 1.2, 0.4]} position={[0, 0.2, -0.8]}>
        <meshStandardMaterial color="#444444" metalness={0.8} roughness={0.2} />
      </Box>
      
      {/* Jetpack Flames */}
      <Cone args={[0.1, 0.5]} position={[-0.2, -0.5, -1.2]}>
        <meshBasicMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={1} />
      </Cone>
      <Cone args={[0.1, 0.5]} position={[0.2, -0.5, -1.2]}>
        <meshBasicMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={1} />
      </Cone>
    </group>
  );
}

// Kim Dokja (AI World Character)
function KimDokja() {
  const bodyRef = useRef();
  
  useFrame((state) => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
      bodyRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={bodyRef} position={[3, 1, 0]}>
      {/* Body */}
      <Cylinder args={[0.4, 0.5, 1.8]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#2c2c54" />
      </Cylinder>
      
      {/* Head */}
      <Sphere args={[0.35]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#ffddbb" />
      </Sphere>
      
      {/* Hair */}
      <Sphere args={[0.38]} position={[0, 1.35, 0]}>
        <meshStandardMaterial color="#2c2c2c" />
      </Sphere>
      
      {/* Arms */}
      <Cylinder args={[0.1, 0.1, 1.2]} position={[-0.6, 0.3, 0]} rotation={[0, 0, Math.PI / 6]}>
        <meshStandardMaterial color="#ffddbb" />
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 1.2]} position={[0.6, 0.3, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <meshStandardMaterial color="#ffddbb" />
      </Cylinder>
      
      {/* Legs */}
      <Cylinder args={[0.12, 0.12, 1.5]} position={[-0.2, -1.2, 0]}>
        <meshStandardMaterial color="#2c2c54" />
      </Cylinder>
      <Cylinder args={[0.12, 0.12, 1.5]} position={[0.2, -1.2, 0]}>
        <meshStandardMaterial color="#2c2c54" />
      </Cylinder>
      
      {/* Book/Phone */}
      <Box args={[0.15, 0.25, 0.03]} position={[-0.8, 0.8, 0.3]} rotation={[0.2, 0, 0]}>
        <meshStandardMaterial color="#ffffff" />
      </Box>
      
      {/* Digital aura */}
      <Torus args={[1.2, 0.05, 8, 32]} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#00ffff" transparent opacity={0.5} />
      </Torus>
      
      <Text
        position={[0, -2.5, 0]}
        fontSize={0.3}
        color="#00ffff"
        anchorX="center"
      >
        Kim Dokja
      </Text>
    </group>
  );
}

// Han Sooyoung (Django World Character)
function HanSooyoung() {
  const bodyRef = useRef();
  
  useFrame((state) => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
      bodyRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    }
  });

  return (
    <group ref={bodyRef} position={[-3, 1, 2]}>
      {/* Body */}
      <Cylinder args={[0.35, 0.45, 1.6]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a472a" />
      </Cylinder>
      
      {/* Head */}
      <Sphere args={[0.33]} position={[0, 1.1, 0]}>
        <meshStandardMaterial color="#ffddbb" />
      </Sphere>
      
      {/* Long Hair */}
      <Sphere args={[0.36]} position={[0, 1.25, -0.1]} scale={[1, 1.2, 1.5]}>
        <meshStandardMaterial color="#4a4a4a" />
      </Sphere>
      
      {/* Arms */}
      <Cylinder args={[0.08, 0.08, 1.1]} position={[-0.5, 0.2, 0]} rotation={[0, 0, Math.PI / 8]}>
        <meshStandardMaterial color="#ffddbb" />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 1.1]} position={[0.5, 0.2, 0]} rotation={[0, 0, -Math.PI / 8]}>
        <meshStandardMaterial color="#ffddbb" />
      </Cylinder>
      
      {/* Legs */}
      <Cylinder args={[0.1, 0.1, 1.4]} position={[-0.15, -1.1, 0]}>
        <meshStandardMaterial color="#1a472a" />
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 1.4]} position={[0.15, -1.1, 0]}>
        <meshStandardMaterial color="#1a472a" />
      </Cylinder>
      
      {/* Laptop/Writing Device */}
      <Box args={[0.4, 0.02, 0.3]} position={[-0.6, 0.6, 0.2]} rotation={[-0.3, 0, 0]}>
        <meshStandardMaterial color="#333333" />
      </Box>
      <Box args={[0.35, 0.25, 0.02]} position={[-0.6, 0.8, 0.4]} rotation={[-0.3, 0, 0]}>
        <meshStandardMaterial color="#000000" emissive="#00ff88" emissiveIntensity={0.2} />
      </Box>
      
      {/* Writing aura */}
      <Torus args={[1.1, 0.04, 8, 32]} position={[0, 0, 0]} rotation={[0, 0, 0]}>
        <meshBasicMaterial color="#00ff88" transparent opacity={0.4} />
      </Torus>
      
      <Text
        position={[0, -2.3, 0]}
        fontSize={0.3}
        color="#00ff88"
        anchorX="center"
      >
        Han Sooyoung
      </Text>
    </group>
  );
}

// Sun Wukong (Cloud World Character)
function SunWukong() {
  const bodyRef = useRef();
  const staffRef = useRef();
  
  useFrame((state) => {
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.3;
      bodyRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    if (staffRef.current) {
      staffRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.2;
    }
  });

  return (
    <group ref={bodyRef} position={[4, 2, -1]}>
      {/* Body */}
      <Cylinder args={[0.4, 0.5, 1.7]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#ff8800" />
      </Cylinder>
      
      {/* Head */}
      <Sphere args={[0.35]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#ffcc88" />
      </Sphere>
      
      {/* Monkey features - ears */}
      <Sphere args={[0.1]} position={[-0.4, 1.2, 0]}>
        <meshStandardMaterial color="#ffcc88" />
      </Sphere>
      <Sphere args={[0.1]} position={[0.4, 1.2, 0]}>
        <meshStandardMaterial color="#ffcc88" />
      </Sphere>
      
      {/* Crown */}
      <Cylinder args={[0.4, 0.35, 0.2]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#ffdd00" metalness={0.8} roughness={0.1} />
      </Cylinder>
      
      {/* Arms */}
      <Cylinder args={[0.12, 0.12, 1.3]} position={[-0.6, 0.2, 0]} rotation={[0, 0, Math.PI / 4]}>
        <meshStandardMaterial color="#ffcc88" />
      </Cylinder>
      <Cylinder args={[0.12, 0.12, 1.3]} position={[0.6, 0.2, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <meshStandardMaterial color="#ffcc88" />
      </Cylinder>
      
      {/* Legs */}
      <Cylinder args={[0.13, 0.13, 1.5]} position={[-0.2, -1.2, 0]}>
        <meshStandardMaterial color="#ff8800" />
      </Cylinder>
      <Cylinder args={[0.13, 0.13, 1.5]} position={[0.2, -1.2, 0]}>
        <meshStandardMaterial color="#ff8800" />
      </Cylinder>
      
      {/* Staff (Ruyi Jingu Bang) */}
      <Cylinder ref={staffRef} args={[0.05, 0.05, 3]} position={[-1.2, 0.5, 0]} rotation={[0, 0, Math.PI / 3]}>
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>
      
      {/* Staff ends */}
      <Cylinder args={[0.08, 0.08, 0.2]} position={[-2.5, 1.8, 0]} rotation={[0, 0, Math.PI / 3]}>
        <meshStandardMaterial color="#ffdd00" metalness={1} roughness={0.1} />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.2]} position={[0.1, -0.8, 0]} rotation={[0, 0, Math.PI / 3]}>
        <meshStandardMaterial color="#ffdd00" metalness={1} roughness={0.1} />
      </Cylinder>
      
      {/* Cloud aura */}
      <Sphere args={[1.5]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
      </Sphere>
      
      {/* Golden aura rings */}
      <Torus args={[1.3, 0.06, 8, 32]} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#ffdd00" transparent opacity={0.6} />
      </Torus>
      <Torus args={[1.0, 0.04, 8, 32]} position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <meshBasicMaterial color="#ff8800" transparent opacity={0.4} />
      </Torus>
      
      <Text
        position={[0, -2.8, 0]}
        fontSize={0.3}
        color="#ff8800"
        anchorX="center"
      >
        Sun Wukong
      </Text>
    </group>
  );
}

// Enhanced 3D Scene with ORV Characters
const ORVCharacter3DScene = ({ worldId }) => {
  const renderCharacter = () => {
    switch (worldId) {
      case 1:
        return <KimDokja />;
      case 2:
        return <HanSooyoung />;
      case 3:
        return <SunWukong />;
      default:
        return <KimDokja />;
    }
  };

  return (
    <div className="orv-character-3d" style={{ width: '100%', height: '400px', margin: '1rem 0' }}>
      <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#00ffff" />
        <pointLight position={[0, 15, 0]} intensity={0.6} />
        
        {renderCharacter()}
        
        <OrbitControls enableZoom={true} maxDistance={12} minDistance={4} />
      </Canvas>
    </div>
  );
};

// Enhanced Astronaut Scene
const EnhancedAstronaut3DScene = () => {
  return (
    <div className="enhanced-astronaut-3d" style={{ width: '100%', height: '500px', marginBottom: '2rem' }}>
      <Canvas camera={{ position: [3, 2, 6], fov: 75 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#ffffff" />
        <spotLight position={[0, 10, 0]} intensity={1} angle={0.3} penumbra={0.5} color="#ffffff" />
        
        <HumanoidAstronaut />
        
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  );
};

export { EnhancedAstronaut3DScene, ORVCharacter3DScene };
export default EnhancedAstronaut3DScene;
