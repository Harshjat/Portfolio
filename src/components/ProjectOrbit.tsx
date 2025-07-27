
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Icon Components
const RocketIcon = () => (
    <motion.svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 group-hover:animate-[boost_0.5s_ease-out_forwards]"
    >
        <style>{`
            @keyframes boost {
                0% { transform: translateY(0) scale(1); opacity: 1; }
                50% { transform: translateY(-8px) scale(1.1); opacity: 0.8; }
                100% { transform: translateY(0) scale(1); opacity: 1; }
            }
        `}</style>
        <path d="M9.11302 5.11299L18.8871 14.887C19.2776 15.2775 19.2776 15.9107 18.8871 16.3012L16.3012 18.887C15.9107 19.2775 15.2776 19.2775 14.8871 18.887L5.11302 9.11299V5.11299H9.11302Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.5 2C12.5 2 15 2.5 17 4.5C19 6.5 19.5 9 19.5 9L15 4.5L12.5 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.5 15L9 19.5C9 19.5 6.5 20 4.5 18C2.5 16 2 13.5 2 13.5L4.5 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </motion.svg>
);

const SpaceshipIcon = () => (
    <motion.svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-500 group-hover:rotate-[360deg]"
    >
        <path d="M12 2L2 22L12 17L22 22L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 17V2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </motion.svg>
);

const SatelliteIcon = () => (
     <motion.svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="group-hover:animate-[spin_2s_linear_infinite]"
    >
        <path d="M14.5002 9.4998L19.0002 4.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 19L9.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 14.9998L17 19.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 8.9998L7 3.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" className="transition-all duration-300 group-hover:fill-accent/20"/>
    </motion.svg>
);

interface Project {
  title: string;
  description: string;
  links: {
    linkedin: string;
    github: string;
    demo: string;
  };
}

interface ProjectOrbitProps {
  projects: Project[];
}

const ProjectCard = ({ project, angle, radius, isHovered, rotation }: { project: Project; angle: number; radius: number; isHovered: boolean; rotation: number; }) => {
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.5; // Elliptical orbit
    const zIndex = isHovered ? 100 : Math.floor(Math.sin(angle + rotation) * 10);
    
    return (
        <motion.div
            className="absolute top-1/2 left-1/2 group"
            style={{
                width: 260,
                height: 180,
                transformStyle: 'preserve-3d',
                x: '-50%',
                y: '-50%',
            }}
            animate={{ 
                translateX: x,
                translateY: y,
                zIndex: zIndex
            }}
            transition={{
                type: 'spring',
                damping: 20,
                stiffness: 80,
            }}
        >
             <motion.div
                className="w-full h-full p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-accent/20 shadow-lg flex flex-col justify-between"
                style={{ transformStyle: 'preserve-3d' }}
                initial={{ transform: 'rotateX(70deg)' }}
                animate={{
                    transform: isHovered 
                        ? 'rotateX(0deg) translateY(-20px)' 
                        : 'rotateX(70deg)',
                    scale: isHovered ? 1.1 : 1,
                    boxShadow: isHovered 
                        ? '0 0 40px hsl(var(--accent)/0.4)' 
                        : '0 0 15px hsl(var(--accent)/0.1)',
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
             >
                <motion.div
                    className="w-full h-full flex flex-col items-center text-center text-foreground"
                    animate={{
                        transform: isHovered ? 'rotateZ(0deg)' : `rotateZ(${-(angle + rotation) * (180/Math.PI)}deg)`,
                    }}
                >
                    <h3 className="text-lg font-bold text-primary-foreground group-hover:text-accent transition-colors text-center">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 mb-4 flex-grow group-hover:text-foreground/90 transition-colors text-center">{project.description}</p>
                    <div className="flex gap-4 mt-auto">
                        <a href={project.links.linkedin} className="group/icon" aria-label="LinkedIn Post">
                            <div className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_15px_hsl(var(--accent))]">
                                <RocketIcon />
                            </div>
                        </a>
                        <a href={project.links.github} className="group/icon" aria-label="GitHub Repository">
                            <div className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_15px_hsl(var(--accent))]">
                                <SpaceshipIcon />
                            </div>
                        </a>
                        <a href={project.links.demo} className="group/icon" aria-label="Live Demo">
                            <div className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_15px_hsl(var(--accent))]">
                                <SatelliteIcon />
                            </div>
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const IconLegend = () => (
    <div className="flex justify-center items-center gap-8 mt-12 p-4 rounded-lg bg-background/30 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <RocketIcon />
            <span>LinkedIn Post</span>
        </div>
         <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <SpaceshipIcon />
            <span>GitHub Repo</span>
        </div>
         <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <SatelliteIcon />
            <span>MVP Demo</span>
        </div>
    </div>
);

const ProjectOrbit: React.FC<ProjectOrbitProps> = ({ projects }) => {
    const [time, setTime] = useState(0);
    const [radius, setRadius] = useState(250);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    useEffect(() => {
      const calculateRadius = () => {
          if (window.innerWidth < 768) {
              setRadius(window.innerWidth / 2 - 80);
          } else {
              setRadius(Math.min(window.innerWidth / 4.5, 250));
          }
      };
  
      calculateRadius();
      window.addEventListener('resize', calculateRadius);
  
      let animationFrameId: number;
      function animateOrbit() {
          setTime(prevTime => prevTime + 0.001);
          animationFrameId = requestAnimationFrame(animateOrbit);
      }
  
      animateOrbit();
  
      return () => {
          if(animationFrameId) {
              cancelAnimationFrame(animationFrameId);
          }
          window.removeEventListener('resize', calculateRadius);
      };
    }, []);

    const numProjects = projects.length;

    return (
        <div className="relative w-full h-[450px] flex flex-col items-center justify-center -mt-24">
            <div className="relative w-full h-full" style={{ perspective: '1500px' }}>
                {/* Central Core */}
                <motion.div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary/30"
                    style={{
                        boxShadow: '0 0 20px 4px hsl(var(--primary)), 0 0 40px 10px hsl(var(--primary)/0.5), inset 0 0 10px hsl(var(--primary))',
                        transformStyle: 'preserve-3d'
                    }}
                    animate={{
                        scale: [1, 1.05, 1],
                        transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                    }}
                />

                {/* Orbit Path */}
                <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none">
                    <ellipse 
                        cx="50%" 
                        cy="50%" 
                        rx={radius}
                        ry={radius * 0.5}
                        fill="none" 
                        stroke="hsl(var(--accent))" 
                        strokeWidth="1"
                        strokeDasharray="4 8"
                        style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: 'rotateX(70deg)'}}
                    />
                </svg>

                <div 
                  className="absolute inset-0 w-full h-full" 
                  style={{ transformStyle: 'preserve-3d' }}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                    {projects.map((project, index) => {
                        const angle = (index / numProjects) * 2 * Math.PI + time;
                        return (
                          <div
                            key={index}
                            onMouseEnter={() => setHoveredIndex(index)}
                            style={{
                                position: 'absolute',
                                top: '0',
                                left: '0',
                                width: '100%',
                                height: '100%',
                                transformStyle: 'preserve-3d',
                            }}
                          >
                            <ProjectCard
                                project={project}
                                angle={angle}
                                radius={radius}
                                isHovered={hoveredIndex === index}
                                rotation={time}
                            />
                          </div>
                        );
                    })}
                </div>
            </div>
            <IconLegend />
        </div>
    );
};

export default ProjectOrbit;
