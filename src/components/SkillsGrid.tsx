
"use client";

import React, { useRef, useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const skills = [
    { name: 'C', category: 'Coding & Web' },
    { name: 'C++', category: 'Coding & Web' },
    { name: 'Java', category: 'Coding & Web' },
    { name: 'Python', category: 'Coding & Web' },
    { name: 'JS', category: 'Coding & Web' },

    { name: 'Wireshark', category: 'Networking & Cloud' },
    { name: 'Packet Tracer', category: 'Networking & Cloud' },
    { name: 'GNS3', category: 'Networking & Cloud' },
    { name: 'AWS', category: 'Networking & Cloud' },

    { name: 'Linux', category: 'Automation & Tools' },
    { name: 'Git', category: 'Automation & Tools' },
    { name: 'VS Code', category: 'Automation & Tools' },

    { name: 'OS', category: 'CS Core' },
    { name: 'Networks', category: 'CS Core' },
    { name: 'TOC', category: 'CS Core' },
    { name: 'Compilers', category: 'CS Core' },

    { name: 'Communication', category: 'Soft Skills' },
    { name: 'Teamwork', category: 'Soft Skills' },
];

const categoryColors: { [key: string]: string } = {
  'Coding & Web': '#61DAFB',
  'Networking & Cloud': '#FF9900',
  'Automation & Tools': '#20C997',
  'CS Core': '#F7DF1E',
  'Soft Skills': '#E83E8C',
};

const SkillsGrid = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const nodesRef = useRef<THREE.Mesh[]>([]);
  const linesRef = useRef<THREE.Line[]>([]);
  const hoveredCategoryRef = useRef<string | null>(null);

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  useEffect(() => {
    hoveredCategoryRef.current = hoveredCategory;
  }, [hoveredCategory]);


  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    let width = currentMount.clientWidth;
    let height = 500;

    // --- One-time setup ---
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 25;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    rendererRef.current = renderer;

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
      const spriteMaterial = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(spriteMaterial);
      sprite.scale.set(canvas.width/20, canvas.height/20, 1);
      
      return sprite;
    };

    skills.forEach(skill => {
      const color = categoryColors[skill.category] || '#ffffff';
      const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true });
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
    nodesRef.current = nodes;


    const lineMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.1,
    });
    
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            if (nodes[i].userData.category === nodes[j].userData.category) {
                const geometry = new THREE.BufferGeometry().setFromPoints([nodes[i].position, nodes[j].position]);
                const line = new THREE.Line(geometry, lineMaterial.clone());
                line.userData.category = nodes[i].userData.category;
                lines.push(line);
                scene.add(line);
            }
        }
    }
    linesRef.current = lines;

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

    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodesRef.current);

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
      nodesRef.current.forEach(node => {
        const material = (node.material as THREE.MeshBasicMaterial);
        const textSprite = node.children[0] as THREE.Sprite;
        const textMaterial = textSprite.material as THREE.SpriteMaterial;
        
        let targetOpacity = 1.0;
        if (hoveredCategoryRef.current && node.userData.category !== hoveredCategoryRef.current) {
            targetOpacity = 0.1;
        }

        material.opacity += (targetOpacity - material.opacity) * 0.05;
        if (textMaterial) {
          textMaterial.opacity = material.opacity;
        }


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
        nodesRef.current.forEach(otherNode => {
            if (node === otherNode) return;
            const distance = node.position.distanceTo(otherNode.position);
            if (distance < 3) { // Repel if too close
                const repulsionForce = new THREE.Vector3().subVectors(node.position, otherNode.position).normalize().multiplyScalar(0.002);
                node.userData.velocity.add(repulsionForce);
            }
        });
      });

      linesRef.current.forEach(line => {
        const material = (line.material as THREE.LineBasicMaterial);
        let targetOpacity = 0.1;
        if (hoveredCategoryRef.current && line.userData.category !== hoveredCategoryRef.current) {
             targetOpacity = 0.0;
        }
        material.opacity += (targetOpacity - material.opacity) * 0.05;

        const geometry = line.geometry as THREE.BufferGeometry;
        const positions = geometry.attributes.position.array as Float32Array;
        
        const startNode = nodesRef.current.find(n => n.id === line.userData.startNodeId);
        const endNode = nodesRef.current.find(n => n.id === line.userData.endNodeId);

        if(!line.userData.startNodeId) {
             const foundStartNode = nodesRef.current.find(n => n.position.x.toFixed(5) === positions[0].toFixed(5) && n.position.y.toFixed(5) === positions[1].toFixed(5) && n.position.z.toFixed(5) === positions[2].toFixed(5));
             const foundEndNode = nodesRef.current.find(n => n.position.x.toFixed(5) === positions[3].toFixed(5) && n.position.y.toFixed(5) === positions[4].toFixed(5) && n.position.z.toFixed(5) === positions[5].toFixed(5));
             if (foundStartNode) line.userData.startNodeId = foundStartNode.id;
             if (foundEndNode) line.userData.endNodeId = foundEndNode.id;
        }


        if(startNode && endNode){
             geometry.setFromPoints([startNode.position, endNode.position]);
             geometry.attributes.position.needsUpdate = true;
        }
      });
      
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
        if (!currentMount || !rendererRef.current || !cameraRef.current) return;
        width = currentMount.clientWidth;
        height = 500;
        rendererRef.current.setSize(width, height);
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      currentMount.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement.parentNode === currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []); // Empty dependency array ensures this runs only once.

  const legendItems = useMemo(() => Object.entries(categoryColors), []);


  return (
    <div className="w-full">
        <div ref={mountRef} className="w-full h-[500px] cursor-pointer" />
        <div className="flex flex-wrap justify-center gap-4 mt-8">
            {legendItems.map(([category, color]) => (
                 <motion.div
                    key={category}
                    className="flex items-center gap-2 text-sm cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + Math.random() * 0.5 }}
                    onMouseEnter={() => setHoveredCategory(category)}
                    onMouseLeave={() => setHoveredCategory(null)}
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
