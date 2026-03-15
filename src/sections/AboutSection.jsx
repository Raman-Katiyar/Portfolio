import React from 'react';
import About from '../components/About';
import { stats } from '../data/projects';

export default function AboutSection() {
  return <About stats={stats} />;
}