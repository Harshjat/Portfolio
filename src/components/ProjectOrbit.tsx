
"use client";

import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { cn } from '@/lib/utils';

// Icon components with hover animations
const RocketIcon = () => (
    <motion.svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="group-hover:-translate-y-1 group-hover:rotate-45 transition-transform duration-300"
    >
        <path d="M9.11302 5.11299L18.8871 14.887C19.2776 15.2775 19.2776 15.9107 18.8871 16.3012L16.3012 18.887C15.9107 19.2775 15.2776 19.2775 14.8871 18.887L5.11302 9.11299V5.11299H9.11302Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.5 2C12.5 2 15 2.5 17 4.5C19 6.5 19.5 9 19.5 9L15 4.5L12.5 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.5 15L9 19.5C9 19.5 6.5 20 4.5 18C2.5 16 2 13.5 2 13.5L4.5 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </motion.svg>
);

const SpaceshipIcon = () => (
    <motion.svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="group-hover:rotate-12 transition-transform duration-300"
    >
        <path d="M12 2L2 22L12 17L22 22L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 17V2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </motion.svg>
);

const SatelliteIcon = () => (
    <motion.svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="group-hover:[&>circle]:fill-accent/50 group-hover:[&>circle]:animate-ping"
    >
        <path d="M14.5002 9.4998L19.0002 4.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 19L9.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 14.9998L17 19.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M12 8.9998L7 3.9998" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" className="transition-all duration-300"/>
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

const ProjectCard = ({ project, angle, radius }: { project: Project; angle: number; radius: number }) => {
    const [isHovered, setIsHovered] = useState(false);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.5; // Elliptical orbit

    return (
        <motion.div
            className="absolute top-1/2 left-1/2"
            style={{
                width: 280,
                height: 200,
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            animate={{
                x: x,
                y: y,
                zIndex: isHovered ? 10 : 1,
            }}
            transition={{
                duration: 0.5,
                ease: "easeInOut",
            }}
        >
            <motion.div
                className="w-full h-full relative"
                animate={{
                    scale: isHovered ? 1.2 : 1,
                    rotate: isHovered ? 0 : (angle * 180 / Math.PI) + 90, // Keep card upright when not hovered
                }}
                 transition={{
                    duration: 0.5,
                    ease: "circOut",
                }}
            >
                {/* Card Shape & Content */}
                <div className="w-full h-full group">
                    <svg viewBox="0 0 280 200" className="absolute inset-0 w-full h-full">
                        <motion.path
                            d="M 40 10 L 240 10 Q 270 10 270 40 L 270 160 Q 270 190 240 190 L 40 190 Q 10 190 10 160 L 10 40 Q 10 10 40 10 Z"
                            fill="hsl(var(--card) / 0.5)"
                            stroke="hsl(var(--accent) / 0.3)"
                            strokeWidth="1"
                            className="transition-all duration-300"
                        />
                        <motion.path
                            d="M 40 10 L 240 10 Q 270 10 270 40 L 270 160 Q 270 190 240 190 L 40 190 Q 10 190 10 160 L 10 40 Q 10 10 40 10 Z"
                            fill="transparent"
                            stroke="hsl(var(--accent))"
                            strokeWidth="2"
                             initial={{ pathLength: 0, pathOffset: 1 }}
                             animate={{ pathLength: isHovered ? 1 : 0, pathOffset: isHovered ? 0 : 1 }}
                             transition={{ duration: 0.5, ease: 'easeInOut' }}
                        />
                    </svg>

                    <motion.div 
                        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
                        transition={{ duration: 0.3, delay: isHovered ? 0.2 : 0 }}
                    >
                        <h3 className="text-xl font-bold text-primary-foreground">{project.title}</h3>
                        <p className="text-sm text-muted-foreground mt-2 mb-4">{project.description}</p>
                        <div className="flex gap-4 mt-auto">
                            <a href={project.links.linkedin} className="group" aria-label="LinkedIn Post">
                                <div className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground">
                                    <RocketIcon />
                                </div>
                            </a>
                            <a href={project.links.github} className="group" aria-label="GitHub Repository">
                                <div className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground">
                                    <SpaceshipIcon />
                                </div>
                            </a>
                            <a href={project.links.demo} className="group" aria-label="Live Demo">
                                <div className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground">
                                    <SatelliteIcon />
                                </div>
                            </a>
                        </div>
                    </motion.div>
                    
                    {/* Unhovered state */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ opacity: isHovered ? 0 : 1 }}
                        transition={{ duration: 0.2, delay: isHovered ? 0 : 0.2 }}
                    >
                         <div className="w-8 h-8 rounded-full bg-accent/50 shadow-[0_0_10px_hsl(var(--accent))]"></div>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const ProjectOrbit: React.FC<ProjectOrbitProps> = ({ projects }) => {
    const [time, setTime] = useState(0);
    const [radius, setRadius] = useState(0);

    useEffect(() => {
        const calculateRadius = () => {
            setRadius(Math.min(window.innerWidth / 2 - 100, 350));
        };

        calculateRadius();

        const animateOrbit = () => {
            setTime(prevTime => prevTime + 0.002);
            requestAnimationFrame(animateOrbit);
        };
        const animationFrameId = requestAnimationFrame(animateOrbit);
        
        window.addEventListener('resize', calculateRadius);
        
        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', calculateRadius);
        };
    }, []);

    const numProjects = projects.length;

    if (radius === 0) {
        return null; // Don't render until radius is calculated on client
    }

    return (
        <div className="relative w-full h-[500px]" style={{ perspective: '1200px' }}>
            {/* Central Sun */}
            <motion.div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-primary/50"
                style={{
                    boxShadow: '0 0 20px 5px hsl(var(--primary)), 0 0 40px 10px hsl(var(--primary)/0.5)',
                }}
            />

            {/* Orbit Path */}
             <svg className="absolute inset-0 w-full h-full opacity-20">
                <ellipse 
                    cx="50%" 
                    cy="50%" 
                    rx={radius}
                    ry={radius * 0.5}
                    fill="none" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth="1"
                    strokeDasharray="4 8"
                />
            </svg>

            <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(60deg)' }}>
                {projects.map((project, index) => {
                    const angle = (index / numProjects) * 2 * Math.PI + time;
                    return (
                        <ProjectCard
                            key={index}
                            project={project}
                            angle={angle}
                            radius={radius}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default ProjectOrbit;
