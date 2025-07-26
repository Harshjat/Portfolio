"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const academicsData = [
  {
    year: '2024',
    degree: 'Bachelor of Technology in Computer Science Engineering',
    institution: 'Ujjain Engineering College, Ujjain',
  },
  {
    year: '2020',
    degree: '12th Class (CBSE Science)',
    institution: 'Kendriya Vidyalaya Dewas, Dewas',
  },
  {
    year: '2018',
    degree: '10th Class (CBSE)',
    institution: 'Satpura Academy Dewas',
  },
];

const YearParticle = ({ year }: { year: string }) => {
    return (
        <div className="absolute -left-20 md:-left-28 flex items-center justify-center w-16 h-16">
            <div className="absolute text-accent text-2xl font-bold opacity-80" style={{ textShadow: '0 0 8px hsl(var(--accent))' }}>
                {year.split('').map((char, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: [0, 1, 0], y: [20, 0, -20] }}
                        transition={{ 
                            duration: 2, 
                            repeat: Infinity, 
                            repeatType: 'loop',
                            delay: i * 0.2 + Math.random() * 0.5,
                            ease: 'easeInOut'
                        }}
                        style={{ display: 'inline-block' }}
                    >
                        {char}
                    </motion.span>
                ))}
            </div>
        </div>
    );
};

const AcademicsTimeline = () => {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="absolute left-4 md:left-0 top-0 h-full w-0.5">
         <div 
            className="absolute top-0 h-full w-full bg-gradient-to-b from-accent/0 via-accent/80 to-accent/0"
            style={{
                boxShadow: '0 0 10px hsl(var(--accent)), 0 0 20px hsl(var(--accent))'
            }}
         />
      </div>
      
      <div className="space-y-24">
        {academicsData.map((item, index) => (
          <div key={index} className="relative pl-12 md:pl-8">
            <YearParticle year={item.year} />
            
            <motion.div
              className="absolute left-4 md:left-0 top-1/2 -translate-y-1/2 -translate-x-1/2"
              whileHover={{ scale: 1.5, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Star className="h-8 w-8 text-accent fill-accent" style={{ filter: 'drop-shadow(0 0 5px hsl(var(--accent)))' }} />
            </motion.div>

            <motion.div
              className="group p-4 rounded-lg transition-all duration-300 hover:bg-card/40 hover:backdrop-blur-sm"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-primary-foreground group-hover:text-accent transition-colors duration-300">
                {item.degree}
              </h3>
              <p className="text-muted-foreground">{item.institution}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcademicsTimeline;
