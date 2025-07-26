"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const GeometricArt = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;
        const currentMount = mountRef.current;
        let width = currentMount.clientWidth;
        let height = currentMount.clientHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        currentMount.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);
        
        // Rotating Polygon
        const polyGeometry = new THREE.IcosahedronGeometry(1.5, 0);
        const polyMaterial = new THREE.MeshStandardMaterial({ 
            color: new THREE.Color("hsl(262, 88%, 66%)"), 
            roughness: 0.3, 
            metalness: 0.6,
            flatShading: true,
        });
        const polygon = new THREE.Mesh(polyGeometry, polyMaterial);
        group.add(polygon);
        
        // Wireframe
        const wireframeGeometry = new THREE.IcosahedronGeometry(1.51, 0);
        const wireframeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.2 });
        const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
        group.add(wireframe);

        // Particle System
        const particleCount = 500;
        const particlesGeometry = new THREE.BufferGeometry();
        const posArray = new Float32Array(particleCount * 3);
        for(let i=0; i < particleCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 10;
        }
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.015,
            color: 0xffffff,
            transparent: true,
            opacity: 0.5,
        });
        const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particleMesh);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);
        const pointLight = new THREE.PointLight(new THREE.Color("hsl(262, 88%, 66%)"), 2, 10);
        pointLight.position.set(0, 0, 2);
        scene.add(pointLight);


        const mouse = new THREE.Vector2();
        const handleMouseMove = (event: MouseEvent) => {
            const rect = currentMount.getBoundingClientRect();
            mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        };
        currentMount.addEventListener('mousemove', handleMouseMove);

        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);

            const elapsedTime = clock.getElapsedTime();
            
            // Animate objects
            polygon.rotation.x = 0.1 * elapsedTime;
            polygon.rotation.y = 0.2 * elapsedTime;
            wireframe.rotation.copy(polygon.rotation);

            particleMesh.rotation.y = -0.05 * elapsedTime;
            
            // Mouse interaction
            group.rotation.y += (mouse.x * 0.5 - group.rotation.y) * 0.05;
            group.rotation.x += (mouse.y * 0.5 - group.rotation.x) * 0.05;

            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            if (!currentMount) return;
            width = currentMount.clientWidth;
            height = currentMount.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            currentMount.removeEventListener('mousemove', handleMouseMove);
            if (currentMount) {
                currentMount.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <motion.div 
            ref={mountRef} 
            className="w-full h-64 md:h-80 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        />
    );
};

export default GeometricArt;
