import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Sphere, Torus, Ring, Stars, Float, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

// Realistic Star Construction
function RealisticStar({ position, size = 1, color = '#ffff88', intensity = 1 }) {
  const starRef = useRef();
  const coronaRef = useRef();
  
  useFrame((state) => {
    if (starRef.current) {
      starRef.current.rotation.y += 0.005;
      // Pulsing effect
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      starRef.current.scale.setScalar(pulse);
    }
    if (coronaRef.current) {
      coronaRef.current.rotation.y -= 0.003;
      coronaRef.current.rotation.x += 0.002;
    }
  });

  // Solar flare particles
  const flareParticles = useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      position: [
        (Math.random() - 0.5) * size * 4,
        (Math.random() - 0.5) * size * 4,
        (Math.random() - 0.5) * size * 4
      ],
      delay: Math.random() * 5
    }));
  }, [size]);

  return (
    <group position={position}>
      {/* Core Star */}
      <Sphere ref={starRef} args={[size, 32, 32]}>
        <meshBasicMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={intensity}
        />
      </Sphere>
      
      {/* Corona/Atmosphere */}
      <Sphere ref={coronaRef} args={[size * 1.5, 32, 32]}>
        <meshBasicMaterial 
          color={color}
          transparent
          opacity={0.3}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </Sphere>
      
      {/* Outer Glow */}
      <Sphere args={[size * 2.2, 16, 16]}>
        <meshBasicMaterial 
          color={color}
          transparent
          opacity={0.1}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Sphere>
      
      {/* Solar Flares */}
      {flareParticles.map((flare, i) => (
        <Float key={i} speed={2} rotationIntensity={0} floatIntensity={0.5}>
          <Sphere args={[0.05]} position={flare.position}>
            <meshBasicMaterial 
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={2}
            />
          </Sphere>
        </Float>
      ))}
      
      {/* Point light for illumination */}
      <pointLight 
        position={[0, 0, 0]} 
        color={color} 
        intensity={intensity * 2}
        distance={size * 15}
        decay={2}
      />
    </group>
  );
}

// Realistic Planet/World Construction
function RealisticWorld({ position, size = 1, colors = ['#4488ff', '#88ff44'], worldType = 'earth', name = '' }) {
  const worldRef = useRef();
  const atmosphereRef = useRef();
  const ringRef = useRef();
  
  useFrame((state) => {
    if (worldRef.current) {
      worldRef.current.rotation.y += 0.01;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += 0.008;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.005;
    }
  });

  // Different world types
  const getWorldTexture = () => {
    switch (worldType) {
      case 'ai':
        return { 
          color: '#00ffff', 
          roughness: 0.1, 
          metalness: 0.8,
          emissive: '#003333',
          emissiveIntensity: 0.3
        };
      case 'django':
        return { 
          color: '#00ff88', 
          roughness: 0.4, 
          metalness: 0.2,
          emissive: '#002211',
          emissiveIntensity: 0.2
        };
      case 'cloud':
        return { 
          color: '#ff8800', 
          roughness: 0.6, 
          metalness: 0.1,
          emissive: '#331100',
          emissiveIntensity: 0.25
        };
      default:
        return { color: colors[0], roughness: 0.5, metalness: 0.3 };
    }
  };

  const worldMaterial = getWorldTexture();

  // Moons/Satellites
  const satellites = useMemo(() => {
    return [...Array(2)].map((_, i) => ({
      angle: (i / 2) * Math.PI * 2,
      distance: size * 3 + i * 0.5,
      size: size * 0.2,
      speed: 0.02 + i * 0.01
    }));
  }, [size]);

  return (
    <group position={position}>
      {/* Main Planet */}
      <Sphere ref={worldRef} args={[size, 64, 64]}>
        <meshStandardMaterial {...worldMaterial} />
      </Sphere>
      
      {/* Atmosphere */}
      <Sphere ref={atmosphereRef} args={[size * 1.1, 32, 32]}>
        <meshBasicMaterial 
          color={worldMaterial.color}
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </Sphere>
      
      {/* Ring System (for some worlds) */}
      {worldType === 'cloud' && (
        <Ring ref={ringRef} args={[size * 1.8, size * 2.5, 64]}>
          <meshBasicMaterial 
            color="#ffaa44"
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
          />
        </Ring>
      )}
      
      {/* Satellites/Moons */}
      {satellites.map((sat, i) => (
        <Float key={i} speed={1} rotationIntensity={0.2} floatIntensity={0.1}>
          <Sphere 
            args={[sat.size, 16, 16]}
            position={[
              Math.cos(sat.angle) * sat.distance,
              Math.sin(sat.angle * 0.5) * sat.distance * 0.3,
              Math.sin(sat.angle) * sat.distance
            ]}
          >
            <meshStandardMaterial color="#cccccc" roughness={0.8} />
          </Sphere>
        </Float>
      ))}
      
      {/* World Name */}
      {name && (
        <Text
          position={[0, size * 1.5, 0]}
          fontSize={0.5}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      )}
    </group>
  );
}

// Enhanced Star Map with realistic celestial bodies
const RealisticStarMap3D = ({ onWorldSelect }) => {
  const worlds = useMemo(() => [
    { 
      id: 1, 
      name: 'AI Constellation', 
      position: [-8, 3, 0], 
      type: 'ai',
      size: 1.5 
    },
    { 
      id: 2, 
      name: 'Django System', 
      position: [0, -3, 3], 
      type: 'django',
      size: 1.8 
    },
    { 
      id: 3, 
      name: 'Cloud Realm', 
      position: [8, 2, -2], 
      type: 'cloud',
      size: 1.6 
    },
  ], []);

  // Background stars
  const backgroundStars = useMemo(() => {
    return [...Array(15)].map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50
      ],
      size: 0.3 + Math.random() * 0.5,
      color: ['#ffff88', '#ff8888', '#88ffff', '#ff88ff'][Math.floor(Math.random() * 4)],
      intensity: 0.5 + Math.random() * 0.5
    }));
  }, []);

  return (
    <div className="realistic-starmap-3d" style={{ width: '100%', height: '700px', margin: '2rem 0' }}>
      <Canvas camera={{ position: [0, 5, 20], fov: 60 }}>
        <ambientLight intensity={0.1} />
        
        {/* Background Starfield */}
        <Stars 
          radius={200} 
          depth={100} 
          count={3000} 
          factor={8} 
          saturation={0} 
          fade 
        />
        
        {/* Background Stars */}
        {backgroundStars.map((star, i) => (
          <RealisticStar 
            key={`bg-star-${i}`}
            position={star.position}
            size={star.size}
            color={star.color}
            intensity={star.intensity}
          />
        ))}
        
        {/* Main World Systems */}
        {worlds.map((world) => (
          <group key={world.id} onClick={() => onWorldSelect(world.id)}>
            <RealisticWorld 
              position={world.position}
              size={world.size}
              worldType={world.type}
              name={world.name}
            />
          </group>
        ))}
        
        {/* Central Star */}
        <RealisticStar 
          position={[0, 0, 0]}
          size={0.8}
          color="#ffffff"
          intensity={1.2}
        />
        
        <OrbitControls 
          enableZoom={true} 
          maxDistance={35} 
          minDistance={8} 
          autoRotate 
          autoRotateSpeed={0.3}
          enablePan={true}
        />
      </Canvas>
    </div>
  );
};

export default RealisticStarMap3D;
