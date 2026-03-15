import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const roles = ['Full Stack Developer', 'React Interface Builder', 'JavaScript Problem Solver'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const step = isDeleting ? 58 : 92;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1200);
        return;
      }

      if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((current) => (current + 1) % roles.length);
        return;
      }

      setTypedText((current) =>
        isDeleting
          ? currentRole.slice(0, current.length - 1)
          : currentRole.slice(0, current.length + 1),
      );
    }, step);

    return () => window.clearTimeout(timeout);
  }, [isDeleting, roleIndex, typedText]);

  return (
    <section id="home" className="site-shell reveal-section relative min-h-[calc(100vh-5rem)] pb-24 pt-24 sm:pt-28">
      <div className="absolute inset-x-0 top-16 -z-10 h-64 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_62%)] blur-2xl" />
      <div className="grid items-end gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {/* Small intro chip keeps the hero understated and easy to customize. */}
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/[0.72]">
            Available for internships, freelance work, and collaborative builds
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="mt-8 text-[3.6rem] font-bold leading-[0.95] tracking-[-0.05em] text-white sm:text-[5rem] lg:text-[6.4rem]"
          >
            Hi, I&apos;m Raman
            <br />
            Full Stack Developer
          </motion.h1>

          <div className="mt-8 flex min-h-[3rem] items-center text-lg font-medium text-white/[0.58] sm:text-2xl">
            <span className="mr-3">I build as a</span>
            <span className="font-display text-white">{typedText}</span>
            <span className="ml-1 inline-block h-7 w-px animate-pulse bg-brand" />
          </div>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/[0.62] sm:text-lg">
            I create clean interfaces, scalable frontend systems, and product experiences that
            feel intentional. My focus is modern web development with strong fundamentals in
            JavaScript, React, backend thinking, and problem solving.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a href="/Raman-Katiyar-Resume.txt" download className="button-primary">
              Download Resume
            </a>
            <a href="#projects" className="button-secondary">
              View Projects
            </a>
            <a href="#contact" className="button-ghost">
              Contact Me
            </a>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Location', value: 'Kanpur, Uttar Pradesh' },
              { label: 'Focus', value: 'Full stack web products' },
              { label: 'Approach', value: 'Minimal, fast, scalable' },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-white/[0.36]">{item.label}</p>
                <p className="mt-3 text-base font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-end"
        >
          {/* This side panel creates the premium portfolio feel with strong spacing and restrained detail. */}
          <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,255,214,0.18),transparent_30%)]" />
            <div className="relative space-y-6">
              <div className="flex items-center justify-between border-b border-white/8 pb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-white/38">Developer Profile</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Modern products with clear engineering structure</h2>
                </div>
                <div className="h-3 w-3 rounded-full bg-brand shadow-[0_0_24px_rgba(120,255,214,0.9)]" />
              </div>

              {[
                'Frontend experiences that stay fast and readable.',
                'Clean component architecture for growing interfaces.',
                'Thoughtful product decisions backed by technical discipline.',
              ].map((item) => (
                <div key={item} className="flex gap-4 rounded-[1.5rem] border border-white/8 bg-black/20 p-4">
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-brand" />
                  <p className="text-sm leading-7 text-white/[0.7]">{item}</p>
                </div>
              ))}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/[0.36]">Primary stack</p>
                  <p className="mt-3 text-lg font-semibold text-white">React, JavaScript, Tailwind, MongoDB</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/[0.36]">Current focus</p>
                  <p className="mt-3 text-lg font-semibold text-white">UI systems, APIs, problem solving</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="mt-16 inline-flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-white/40"
      >
        Scroll
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-base text-white/70">
          ↓
        </span>
      </motion.a>
    </section>
  );
}
