import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import './StarMap.css';

const skills = [
  { id: 1, name: 'AI & Machine Learning', desc: 'Built intelligent systems and models.', link: 'https://github.com/your-ai-project' },
  { id: 2, name: 'Django Web Development', desc: 'Developed scalable web apps.', link: 'https://github.com/your-django-project' },
  { id: 3, name: 'AWS Cloud', desc: 'Deployed cloud solutions.', link: 'https://github.com/your-aws-project' },
  // Add more worlds/stars as needed
];

const StarMap = ({ onSelectWorld }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;
    
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;
    
    if (width === 0 || height === 0) return;
    
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0a0a23');
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 50;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // Create stars/worlds
    const starGeometry = new THREE.SphereGeometry(3.5, 32, 32); // Larger stars
    const starMaterial = new THREE.MeshBasicMaterial({ color: 0x00ffff, emissive: 0x00ffff, emissiveIntensity: 0.8 });
    const stars = skills.map((skill, i) => {
      const star = new THREE.Mesh(starGeometry, starMaterial.clone());
      star.position.x = Math.cos((i / skills.length) * Math.PI * 2) * 22;
      star.position.y = Math.sin((i / skills.length) * Math.PI * 2) * 22;
      star.position.z = Math.sin((i / skills.length) * Math.PI) * 8; // Add some z-depth
      star.userData = skill;
      scene.add(star);
      return star;
    });

    // Animation loop
    const animate = () => {
      stars.forEach(star => {
        star.rotation.y += 0.01;
      });
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Handle click
    const handleClick = (event) => {
      const mouse = new THREE.Vector2();
      mouse.x = (event.offsetX / width) * 2 - 1;
      mouse.y = -(event.offsetY / height) * 2 + 1;
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(stars);
      if (intersects.length > 0) {
        onSelectWorld(intersects[0].object.userData);
      }
    };
    renderer.domElement.addEventListener('click', handleClick);

    return () => {
      if (renderer.domElement && mountRef.current) {
        renderer.domElement.removeEventListener('click', handleClick);
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onSelectWorld]);

  return <div ref={mountRef} className="star-map-canvas" style={{ width: '100%', height: '500px', margin: '2rem 0' }} />;
};

export default StarMap;
