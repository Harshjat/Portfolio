
"use client";

import React, { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const skills = [
  { name: 'C', category: 'Programming Languages & Web Development' },
  { name: 'C++', category: 'Programming Languages & Web Development' },
  { name: 'Java', category: 'Programming Languages & Web Development' },
  { name: 'Python', category: 'Programming Languages & Web Development' },
  { name: 'HTML', category: 'Programming Languages & Web Development' },
  { name: 'CSS', category: 'Programming Languages & Web Development' },
  { name: 'JavaScript', category: 'Programming Languages & Web Development' },
  { name: 'Wireshark', category: 'Networking & Cloud Technologies' },
  { name: 'Cisco Packet Tracer', category: 'Networking & Cloud Technologies' },
  { name: 'GNS3', category: 'Networking & Cloud Technologies' },
  { name: 'AWS (EC2, VPC, S3)', category: 'Networking & Cloud Technologies' },
  { name: 'Linux', category: 'Network Automation Tools & Platforms' },
  { name: 'Git', category: 'Network Automation Tools & Platforms' },
  { name: 'Bash scripting', category: 'Network Automation Tools & Platforms' },
  { name: 'Visual Studio Code', category: 'Network Automation Tools & Platforms' },
  { name: 'Operating Systems', category: 'Core Computer Science Subjects' },
  { name: 'Computer Networks', category: 'Core Computer Science Subjects' },
  { name: 'Theory of Computation', category: 'Core Computer Science Subjects' },
  { name: 'Compiler Design', category: 'Core Computer Science Subjects' },
  { name: 'English Communication', category: 'Soft Skills' },
  { name: 'Team Collaboration', category: 'Soft Skills' },
  { name: 'Analytical Problem-Solving', category: 'Soft Skills' },
  { name: 'Time Management', category: 'Soft Skills' },
];

const categoryColors: { [key: string]: string } = {
  'Programming Languages & Web Development': '#61DAFB',
  'Networking & Cloud Technologies': '#4666FF',
  'Network Automation Tools & Platforms': '#764ABC',
  'Core Computer Science Subjects': '#F7DF1E',
  'Soft Skills': '#9FE2BF',
};

const SkillsGrid = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    let width = currentMount.clientWidth;
    let height = 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    currentMount.appendChild(renderer.domElement);

    const nodes: THREE.Mesh[] = [];
    const lines: THREE.Line[] = [];
    const sphereGeometry = new THREE.SphereGeometry(0.3, 16, 16);

    const createTextSprite = (text: string) => {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) return new THREE.Sprite();

      const fontSize = 24;
      context.font = `${fontSize}px Arial`;
      const textWidth = context.measureText(text).width;
      
      canvas.width = textWidth + 10;
      canvas.height = fontSize + 10;
      
      context.font = `${fontSize}px Arial`;
      context.fillStyle = 'rgba(255, 255, 255, 0.8)';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(text, canvas.width / 2, canvas.height / 2);

      const texture = new THREE.CanvasTexture(canvas);
      const spriteMaterial = new THREE.SpriteMaterial({ map: texture });
      const sprite = new THREE.Sprite(spriteMaterial);
      sprite.scale.set(canvas.width/20, canvas.height/20, 1);
      
      return sprite;
    };


    skills.forEach(skill => {
      const color = categoryColors[skill.category] || '#ffffff';
      const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color) });
      const node = new THREE.Mesh(sphereGeometry, material);
      
      node.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      );
      
      (node.userData as any) = {
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        ),
        originalColor: new THREE.Color(color),
        category: skill.category,
        name: skill.name,
      };

      const textSprite = createTextSprite(skill.name);
      textSprite.position.y = 0.5;
      node.add(textSprite);

      nodes.push(node);
      scene.add(node);
    });

    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.1,
    });
    
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            if (nodes[i].userData.category === nodes[j].userData.category) {
                const geometry = new THREE.BufferGeometry().setFromPoints([nodes[i].position, nodes[j].position]);
                const line = new THREE.Line(geometry, lineMaterial);
                lines.push(line);
                scene.add(line);
            }
        }
    }


    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let intersected: THREE.Object3D | null = null;

    const handleMouseMove = (event: MouseEvent) => {
        if (!currentMount) return;
        const rect = currentMount.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };
    
    currentMount.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodes);

      if (intersects.length > 0) {
        if (intersected !== intersects[0].object) {
            if (intersected) {
                (intersected as THREE.Mesh).material.color.set((intersected.userData as any).originalColor);
            }
            intersected = intersects[0].object;
            (intersected as THREE.Mesh).material.color.set(0xffffff);
        }
      } else {
          if (intersected) {
              (intersected as THREE.Mesh).material.color.set((intersected.userData as any).originalColor);
          }
          intersected = null;
      }
      
      const boundingRadius = 15;
      nodes.forEach(node => {
        // Apply velocity
        node.position.add(node.userData.velocity);
        
        // Brownian motion / random walk
        node.userData.velocity.add(new THREE.Vector3(
            (Math.random() - 0.5) * 0.001,
            (Math.random() - 0.5) * 0.001,
            (Math.random() - 0.5) * 0.001
        ));
        
        // Dampen velocity
        node.userData.velocity.multiplyScalar(0.99);

        // Boundary collision
        if (node.position.length() > boundingRadius) {
            node.userData.velocity.add(node.position.clone().normalize().multiplyScalar(-0.01));
        }

        // Repulsion force between nodes
        nodes.forEach(otherNode => {
            if (node === otherNode) return;
            const distance = node.position.distanceTo(otherNode.position);
            if (distance < 3) { // Repel if too close
                const repulsionForce = new THREE.Vector3().subVectors(node.position, otherNode.position).normalize().multiplyScalar(0.002);
                node.userData.velocity.add(repulsionForce);
            }
        });
      });

      lines.forEach(line => {
        const [startNode, endNode] = nodes.filter(n => 
          (line.geometry.attributes.position as any).array.includes(n.position.x) &&
          (line.geometry.attributes.position as any).array.includes(n.position.y) &&
          (line.geometry.attributes.position as any).array.includes(n.position.z)
        );

        if(startNode && endNode){
             line.geometry.setFromPoints([startNode.position, endNode.position]);
             line.geometry.attributes.position.needsUpdate = true;
        }
      });
      
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
        if (!currentMount) return;
        width = currentMount.clientWidth;
        height = 500;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      currentMount.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      currentMount.removeChild(renderer.domElement);
    };
  }, []);

  const legendItems = useMemo(() => Object.entries(categoryColors), []);


  return (
    <div className="w-full">
        <div ref={mountRef} className="w-full h-[500px] cursor-pointer" />
        <div className="flex flex-wrap justify-center gap-4 mt-8">
            {legendItems.map(([category, color]) => (
                 <motion.div
                    key={category}
                    className="flex items-center gap-2 text-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + Math.random() * 0.5 }}
                >
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}/>
                    <span>{category}</span>
                </motion.div>
            ))}
        </div>
    </div>
  );
};

export default SkillsGrid;
