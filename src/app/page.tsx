"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowDown, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import Header from '@/components/Header';
import CosmicBackground from '@/components/CosmicBackground';
import BackgroundCustomizer from '@/components/BackgroundCustomizer';
import type { PersonalizeBackgroundOutput } from '@/ai/flows/personalize-background';
import SkillChart from '@/components/SkillChart';
import AcademicsTimeline from '@/components/AcademicsTimeline';
import SkillsGrid from '@/components/SkillsGrid';

type BackgroundState = Omit<PersonalizeBackgroundOutput, 'explanation'>;

const projects = [
  {
    title: 'Stellar Navigation System',
    description: 'A conceptual UI for interstellar travel, featuring real-time celestial body tracking.',
    image: 'https://placehold.co/600x400',
    hint: 'space technology',
    link: '#',
  },
  {
    title: 'Project Nebula',
    description: 'Generative art project creating unique nebula formations using particle simulations.',
    image: 'https://placehold.co/600x400',
    hint: 'generative art',
    link: '#',
  },
  {
    title: 'Quantum Entanglement Visualizer',
    description: 'An interactive WebGL experiment to visualize the principles of quantum entanglement.',
    image: 'https://placehold.co/600x400',
    hint: 'quantum physics',
    link: '#',
  },
  {
    title: 'Exo-Planet Discovery Portal',
    description: 'A data-driven platform for browsing and visualizing newly discovered exoplanets.',
    image: 'https://placehold.co/600x400',
    hint: 'data visualization',
    link: '#',
  },
];

const socialLinks = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Mail, href: '#', label: 'Email' },
];

const FractalDivider = () => (
    <svg width="100%" height="20" viewBox="0 0 1200 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="my-8">
      <path d="M0 10L50 15L100 5L150 10L200 15L250 5L300 10L350 15L400 5L450 10L500 15L550 5L600 10L650 15L700 5L750 10L800 15L850 5L900 10L950 15L1000 5L1050 10L1100 15L1150 5L1200 10" stroke="hsl(var(--accent))" strokeWidth="1" strokeOpacity="0.5"/>
    </svg>
  );

export default function Home() {
  const [backgroundState, setBackgroundState] = useState<BackgroundState>({
    starDensity: 0.5,
    meteorFrequency: 0.2,
    cosmicParticleIntensity: 0.3,
  });

  const handlePersonalize = (newValues: BackgroundState) => {
    setBackgroundState(newValues);
  };

  return (
    <div className="relative">
      <CosmicBackground {...backgroundState} />
      <Header />

      <main className="relative z-10">
        <section id="home" className="min-h-screen flex items-center justify-center text-center px-4">
          <div className="flex flex-col items-center gap-6">
            <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter animate-fade-in-down">
              Jane Doe
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl animate-fade-in-up">
              Creative Developer & Designer exploring the cosmos of code and creativity.
            </p>
            <a href="#projects" className="animate-fade-in-up animation-delay-300">
              <Button size="lg" className="group">
                View My Work
                <ArrowDown className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform" />
              </Button>
            </a>
          </div>
        </section>

        <section id="about" className="py-20 md:py-32 container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-16 items-center">
            <div className="md:col-span-2 flex justify-center">
                <div className="relative w-64 h-72 md:w-80 md:h-96">
                    <div className="absolute inset-0 bg-accent transform -rotate-6 rounded-2xl"></div>
                    <div 
                        className="absolute inset-0 w-full h-full bg-card/80 backdrop-blur-sm rounded-2xl shadow-2xl"
                        style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                    >
                        <Image 
                            src="https://placehold.co/600x400" 
                            alt="A portrait of Jane Doe" 
                            width={600}
                            height={400}
                            className="w-full h-full object-cover"
                            data-ai-hint="portrait person"
                        />
                    </div>
                </div>
            </div>
            <div className="md:col-span-3 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold font-headline flex items-center gap-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="hsl(var(--accent))" strokeWidth="2" strokeLinejoin="round"/></svg>
                About Me
              </h2>
              <FractalDivider />
              <p className="text-muted-foreground leading-relaxed">
                Hello! I'm Jane, a passionate developer and designer with a love for creating immersive digital experiences. My work is driven by a curiosity for new technologies and a desire to blend art with functionality. 
              </p>
               <p className="text-muted-foreground leading-relaxed">
                I specialize in front-end development, interactive 3D graphics, and user-centric design. When I'm not coding, you can find me stargazing, exploring generative art, or diving into science fiction. Let's create something out of this world together.
              </p>
              <div className="pt-6">
                <SkillChart />
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="py-20 md:py-32 bg-background/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-16">Core Competencies</h2>
            <SkillsGrid />
          </div>
        </section>

        <section id="academics" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-16">Academics</h2>
            <AcademicsTimeline />
          </div>
        </section>

        <section id="projects" className="py-20 md:py-32 bg-card/20" style={{ perspective: '1000px' }}>
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-16">Projects</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <div key={index} className="group relative" style={{ transformStyle: 'preserve-3d' }}>
                            <Card className="bg-card/40 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:shadow-[0_0_30px_5px_hsl(var(--accent)/0.4)]" style={{ transform: 'translateZ(0)' }}>
                                <div className="absolute inset-0 border-2 border-transparent rounded-xl transition-all duration-500 group-hover:border-accent/50 group-hover:scale-105"></div>
                                <CardHeader className="p-0">
                                    <div className="relative h-60 w-full overflow-hidden">
                                        <Image 
                                            src={project.image} 
                                            alt={project.title} 
                                            layout="fill" 
                                            objectFit="cover" 
                                            className="transition-transform duration-500 group-hover:scale-110" 
                                            data-ai-hint={project.hint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-6 space-y-4">
                                    <CardTitle className="text-2xl font-bold">{project.title}</CardTitle>
                                    <CardDescription>{project.description}</CardDescription>
                                    <Button asChild variant="secondary" className="mt-4">
                                        <a href={project.link}>Explore Project</a>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        
        <section id="contact" className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Get In Touch</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              I'm currently available for freelance work and open to new opportunities. Feel free to reach out.
            </p>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social) => (
                <Button key={social.label} asChild variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-accent/20">
                  <a href={social.href} aria-label={social.label}>
                    <social.icon className="h-6 w-6 text-accent" />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <footer className="py-8 bg-background/50 border-t border-white/10">
          <div className="container mx-auto px-4 text-center text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} Jane Doe. All rights reserved.</p>
          </div>
      </footer>

      <BackgroundCustomizer onPersonalize={handlePersonalize} initialValues={backgroundState} />
    </div>
  );
}
