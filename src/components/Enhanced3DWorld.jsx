import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Torus, Dodecahedron, Icosahedron, Stars, Float, Text3D, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Floating Data Structures for each world
function WorldStructures({ worldId }) {
  const structures = useMemo(() => {
    const configs = {
      1: { // AI World
        shapes: [
          { type: 'dodecahedron', position: [-3, 2, 1], color: '#00ffff', scale: 0.8 },
          { type: 'icosahedron', position: [3, -1, -2], color: '#0099ff', scale: 1.2 },
          { type: 'sphere', position: [0, 3, 2], color: '#00ccff', scale: 0.6 },
        ]
      },
      2: { // Django World
        shapes: [
          { type: 'torus', position: [-2, 1, 0], color: '#00ff88', scale: 1.0 },
          { type: 'dodecahedron', position: [2, -2, 1], color: '#00cc66', scale: 0.9 },
          { type: 'sphere', position: [0, 2, -1], color: '#00ff44', scale: 0.7 },
        ]
      },
      3: { // Cloud World
        shapes: [
          { type: 'icosahedron', position: [-1, 2, 2], color: '#ff8800', scale: 1.1 },
          { type: 'torus', position: [2, 0, -1], color: '#ffaa44', scale: 0.8 },
          { type: 'dodecahedron', position: [-2, -1, 0], color: '#ff6600', scale: 0.9 },
        ]
      }
    };
    return configs[worldId] || configs[1];
  }, [worldId]);

  return (
    <group>
      {structures.shapes.map((shape, i) => (
        <Float key={i} speed={1 + i * 0.5} rotationIntensity={0.3} floatIntensity={0.2}>
          <ShapeComponent 
            type={shape.type}
            position={shape.position}
            color={shape.color}
            scale={shape.scale}
          />
        </Float>
      ))}
    </group>
  );
}

// Dynamic Shape Component
function ShapeComponent({ type, position, color, scale }) {
  const meshRef = useRef();
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.015;
    }
  });

  const ShapeElement = () => {
    const commonProps = {
      ref: meshRef,
      args: type === 'torus' ? [1, 0.3, 16, 32] : [1],
      scale: [scale, scale, scale]
    };

    switch (type) {
      case 'torus':
        return <Torus {...commonProps} />;
      case 'dodecahedron':
        return <Dodecahedron {...commonProps} />;
      case 'icosahedron':
        return <Icosahedron {...commonProps} />;
      default:
        return <Sphere {...commonProps} />;
    }
  };

  return (
    <group position={position}>
      <ShapeElement>
        <meshStandardMaterial 
          color={color}
          metalness={0.7}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </ShapeElement>
      
      {/* Particle Effects */}
      {[...Array(8)].map((_, i) => (
        <Sphere 
          key={i}
          args={[0.05]}
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 2,
            Math.sin((i / 8) * Math.PI * 2) * 2,
            Math.sin((i / 8) * Math.PI * 4) * 0.5
          ]}
        >
          <meshBasicMaterial 
            color={color}
            transparent
            opacity={0.6}
          />
        </Sphere>
      ))}
    </group>
  );
}

// Enhanced 3D World Scene
const Enhanced3DWorld = ({ worldId }) => {
  return (
    <div className="enhanced-3d-world" style={{ width: '100%', height: '500px', margin: '2rem 0' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#00ffff" />
        <pointLight position={[0, 15, 0]} intensity={0.6} color="#ff8800" />
        
        <Stars 
          radius={120} 
          depth={60} 
          count={1500} 
          factor={5} 
          saturation={0} 
          fade 
        />
        
        <WorldStructures worldId={worldId} />
        
        {/* Central Energy Core */}
        <Float speed={0.5} rotationIntensity={1} floatIntensity={0.3}>
          <Sphere args={[0.8]} position={[0, 0, 0]}>
            <meshPhysicalMaterial 
              color="#00ffff"
              metalness={0.9}
              roughness={0.1}
              transmission={0.9}
              transparent
              opacity={0.8}
            />
          </Sphere>
        </Float>
        
        <OrbitControls enableZoom={true} maxDistance={15} minDistance={3} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default Enhanced3DWorld;
