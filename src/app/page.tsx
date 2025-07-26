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
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">About Me</h2>
              <p className="text-muted-foreground leading-relaxed">
                Hello! I'm Jane, a passionate developer and designer with a love for creating immersive digital experiences. My work is driven by a curiosity for new technologies and a desire to blend art with functionality. I specialize in front-end development, interactive 3D graphics, and user-centric design.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you can find me stargazing, exploring generative art, or diving into science fiction. Let's create something out of this world together.
              </p>
            </div>
            <div className="relative h-80 w-full">
               <Image src="https://placehold.co/600x400" alt="A portrait of Jane Doe" layout="fill" objectFit="cover" className="rounded-lg shadow-2xl" data-ai-hint="portrait person" />
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 md:py-32 bg-card/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-white/10 overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                  <CardHeader>
                    <div className="relative h-60 w-full mb-4">
                       <Image src={project.image} alt={project.title} layout="fill" objectFit="cover" className="rounded-t-lg" data-ai-hint={project.hint} />
                    </div>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="secondary">
                      <a href={project.link}>Explore Project</a>
                    </Button>
                  </CardContent>
                </Card>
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
