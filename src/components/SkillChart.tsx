"use client"

import React, { useEffect, useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

const skillsData = [
  { subject: 'React', A: 110, fullMark: 150 },
  { subject: '3D Graphics', A: 95, fullMark: 150 },
  { subject: 'UX/UI Design', A: 85, fullMark: 150 },
  { subject: 'GenAI', A: 105, fullMark: 150 },
  { subject: 'Next.js', A: 120, fullMark: 150 },
  { subject: 'Data Viz', A: 90, fullMark: 150 },
];

const SkillChart = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return <div className="w-full h-64 bg-muted/20 animate-pulse rounded-lg" />;
    }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillsData}>
        <PolarGrid stroke="hsl(var(--border))" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
        <Radar name="Proficiency" dataKey="A" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" fillOpacity={0.4} />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export default SkillChart;
