import React, { Suspense, lazy } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';

const Skills = lazy(() => import('./components/Skills'));
const ProjectsSection = lazy(() => import('./sections/ProjectsSection'));
const Services = lazy(() => import('./components/Services'));
const Contact = lazy(() => import('./components/Contact'));

export default function App() {
  return (
    <div className="relative overflow-x-hidden bg-noir text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(120,255,214,0.12),transparent_22%),linear-gradient(180deg,#09090b_0%,#0f1012_100%)]" />
        <div className="absolute left-[-8%] top-12 h-[24rem] w-[24rem] rounded-full bg-white/4 blur-2xl" />
        <div className="absolute right-[-6%] top-[22rem] h-[20rem] w-[20rem] rounded-full bg-brand/10 blur-2xl" />
      </div>
      <Navbar />
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user" transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
          <main className="relative">
            <HeroSection />
            <AboutSection />
            <Suspense fallback={<div className="site-shell py-24 text-sm text-white/50">Loading section...</div>}>
              <Skills />
              <ProjectsSection />
              <Services />
              <Contact />
            </Suspense>
          </main>
        </MotionConfig>
      </LazyMotion>
      <Footer />
    </div>
  );
}
