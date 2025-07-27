
"use client";

import React, { useRef, useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const skills = [
    { name: 'C', category: 'Coding & Web', alwaysVisible: true },
    { name: 'C++', category: 'Coding & Web', alwaysVisible: true },
    { name: 'Java', category: 'Coding & Web', alwaysVisible: true },
    { name: 'Python', category: 'Coding & Web', alwaysVisible: true },
    { name: 'JS', category: 'Coding & Web', alwaysVisible: true },
    { name: 'HTML', category: 'Coding & Web', alwaysVisible: false },
    { name: 'CSS', category: 'Coding & Web', alwaysVisible: false },
    { name: 'R', category: 'Coding & Web', alwaysVisible: false },

    { name: 'Wireshark', category: 'Networking & Cloud', alwaysVisible: true },
    { name: 'Packet Tracer', category: 'Networking & Cloud', alwaysVisible: true },
    { name: 'GNS3', category: 'Networking & Cloud', alwaysVisible: true },
    { name: 'AWS', category: 'Networking & Cloud', alwaysVisible: true },

    { name: 'Linux', category: 'Automation & Tools', alwaysVisible: true },
    { name: 'Git', category: 'Automation & Tools', alwaysVisible: true },
    { name: 'VS Code', category: 'Automation & Tools', alwaysVisible: true },
    { name: 'Database', category: 'Automation & Tools', alwaysVisible: false },
    { name: 'AI Tools', category: 'Automation & Tools', alwaysVisible: false },

    { name: 'OS', category: 'CS Core', alwaysVisible: true },
    { name: 'Networks', category: 'CS Core', alwaysVisible: true },
    { name: 'TOC', category: 'CS Core', alwaysVisible: true },
    { name: 'Compilers', category: 'CS Core', alwaysVisible: true },

    { name: 'Communication', category: 'Soft Skills', alwaysVisible: true },
    { name: 'Teamwork', category: 'Soft Skills', alwaysVisible: true },
    { name: 'Problem-Solving', category: 'Soft Skills', alwaysVisible: false },
    { name: 'Time Mgmt', category: 'Soft Skills', alwaysVisible: false },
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
  const animationFrameIdRef = useRef<number>();

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  useEffect(() => {
    hoveredCategoryRef.current = hoveredCategory;
  }, [hoveredCategory]);


  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    let width = currentMount.clientWidth;
    let height = currentMount.clientHeight || 500;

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
      const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: skill.alwaysVisible ? 1 : 0 });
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
        alwaysVisible: skill.alwaysVisible,
      };

      const textSprite = createTextSprite(skill.name);
      textSprite.position.y = 0.5;
      (textSprite.material as THREE.SpriteMaterial).opacity = skill.alwaysVisible ? 1 : 0;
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
                line.userData.nodeA = nodes[i];
                line.userData.nodeB = nodes[j];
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

    const animate = () => {
      animationFrameIdRef.current = requestAnimationFrame(animate);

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
        
        let targetOpacity = 0.1;
        if (node.userData.alwaysVisible) {
            targetOpacity = 1.0;
            if(hoveredCategoryRef.current && node.userData.category !== hoveredCategoryRef.current) {
                targetOpacity = 0.1;
            }
        } else {
             targetOpacity = (hoveredCategoryRef.current === node.userData.category) ? 1.0 : 0.0;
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
        
        const nodeA = line.userData.nodeA;
        const nodeB = line.userData.nodeB;
        const bothVisible = (nodeA.material.opacity > 0.1 && nodeB.material.opacity > 0.1);

        let targetOpacity = 0.1;
        if (hoveredCategoryRef.current) {
            if (line.userData.category === hoveredCategoryRef.current && bothVisible) {
                targetOpacity = 0.1;
            } else {
                targetOpacity = 0.0;
            }
        }
        
        material.opacity += (targetOpacity - material.opacity) * 0.05;
        
        const geometry = line.geometry as THREE.BufferGeometry;
        geometry.setFromPoints([nodeA.position, nodeB.position]);
        geometry.attributes.position.needsUpdate = true;
      });
      
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
        if (!currentMount || !rendererRef.current || !cameraRef.current) return;
        width = currentMount.clientWidth;
        height = currentMount.clientHeight || 500;
        rendererRef.current.setSize(width, height);
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      currentMount.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      if (rendererRef.current?.domElement.parentNode === currentMount) {
        currentMount.removeChild(rendererRef.current.domElement);
      }
    };
  }, []); // Empty dependency array ensures this runs only once.

  const legendItems = useMemo(() => Object.entries(categoryColors), []);


  return (
    <div className="w-full grid md:grid-cols-3 gap-8 items-center">
      <div className="md:col-span-1">
        <div className="flex flex-col gap-4">
            {legendItems.map(([category, color]) => (
                <motion.div
                    key={category}
                    className="flex items-center gap-3 text-sm cursor-pointer p-3 rounded-lg transition-all duration-300 hover:bg-card/50 hover:shadow-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + Math.random() * 0.5 }}
                    onMouseEnter={() => setHoveredCategory(category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    whileHover={{ scale: 1.05, x: 5 }}
                >
                    <div className="w-4 h-4 rounded-full transition-all duration-300" style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}/>
                    <span className="font-semibold">{category}</span>
                </motion.div>
            ))}
        </div>
      </div>
      <div ref={mountRef} className="w-full h-[500px] cursor-pointer md:col-span-2" />
    </div>
  );
};

export default SkillsGrid;
