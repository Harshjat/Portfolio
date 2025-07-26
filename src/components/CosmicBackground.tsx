"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface CosmicBackgroundProps {
  starDensity?: number;
  meteorFrequency?: number;
  cosmicParticleIntensity?: number;
}

const CosmicBackground: React.FC<CosmicBackgroundProps> = ({
  starDensity = 0.5,
  meteorFrequency = 0.2,
  cosmicParticleIntensity = 0.3,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    let width = currentMount.clientWidth;
    let height = currentMount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);
    
    let starMaterial: THREE.PointsMaterial;
    let stars: THREE.Points;
    let cosmicParticles: THREE.Points;
    let meteors: THREE.Group = new THREE.Group();
    scene.add(meteors);

    const createStars = () => {
        if(stars) scene.remove(stars);
        const starCount = 20000 * starDensity;
        const starVertices = [];
        for (let i = 0; i < starCount; i++) {
            const x = (Math.random() - 0.5) * 2000;
            const y = (Math.random() - 0.5) * 2000;
            const z = (Math.random() - 0.5) * 2000;
            starVertices.push(x, y, z);
        }
        const starGeometry = new THREE.BufferGeometry();
        starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
        starMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.7,
            transparent: true,
            blending: THREE.AdditiveBlending,
            opacity: 0.8
        });
        stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);
    };

    const createCosmicParticles = () => {
        if(cosmicParticles) scene.remove(cosmicParticles);
        const particleCount = 500 * cosmicParticleIntensity;
        const particleVertices = [];
        for (let i = 0; i < particleCount; i++) {
            const x = (Math.random() - 0.5) * 100;
            const y = (Math.random() - 0.5) * 100;
            const z = (Math.random() - 1) * 100;
            particleVertices.push(x, y, z);
        }
        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particleVertices, 3));
        const particleMaterial = new THREE.PointsMaterial({
            color: 0x6772E5,
            size: 0.2,
            transparent: true,
            blending: THREE.AdditiveBlending,
        });
        cosmicParticles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(cosmicParticles);
    }
    
    const createMeteor = () => {
        const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 1, 0)]);
        const material = new THREE.LineBasicMaterial({
            color: 0xffffff,
            linewidth: 2,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
        });
        const meteor = new THREE.Line(geometry, material);
        meteor.scale.set(10, 10, 10);
        
        const x = (Math.random() - 0.5) * 200;
        const y = Math.random() * 100 + 50;
        const z = (Math.random() - 0.5) * 200;
        meteor.position.set(x, y, z);
        
        const targetX = x - 200;
        const targetY = y - 200;
        (meteor as any).userData = {
            velocity: new THREE.Vector3(targetX - x, targetY - y, 0).normalize().multiplyScalar(2),
            life: 100,
        };
        
        meteors.add(meteor);
    }

    createStars();
    createCosmicParticles();

    const handleResize = () => {
      width = currentMount.clientWidth;
      height = currentMount.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    
    const mouse = new THREE.Vector2();
    const handleMouseMove = (event: MouseEvent) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }
    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (stars) {
          stars.rotation.y += 0.00005;
      }
      
      if (cosmicParticles) {
          cosmicParticles.rotation.y += 0.0005;
      }

      if (Math.random() < 0.005 * meteorFrequency) {
          createMeteor();
      }
      
      meteors.children.forEach(meteor => {
          meteor.position.add((meteor as any).userData.velocity);
          (meteor as any).userData.life -= 1;
          if ((meteor.material as THREE.LineBasicMaterial).opacity > 0) {
              (meteor.material as THREE.LineBasicMaterial).opacity -= 0.01;
          }
          if ((meteor as any).userData.life <= 0) {
              meteors.remove(meteor);
          }
      });

      camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.02;
      camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement.parentNode === currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, [starDensity, meteorFrequency, cosmicParticleIntensity]); 
  // Rerun effect if props change

  return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full z-0" />;
};

export default CosmicBackground;
