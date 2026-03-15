import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ value, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) {
      return undefined;
    }

    let frameId;
    const duration = 1000;
    const start = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.round(progress * value));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <div ref={ref} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <p className="text-4xl font-bold text-white sm:text-5xl">
        {count}
        {suffix}
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.28em] text-slate-400">{label}</p>
    </div>
  );
}

export default function About({ stats }) {
  const localStats = stats ?? [];

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.65 }}
      className="site-shell reveal-section py-24"
    >
      {/* About keeps the brand narrative concise and easy to edit from one place. */}
      <p className="section-kicker">About</p>
      <h2 className="section-heading max-w-4xl">A developer focused on clean interfaces, dependable systems, and thoughtful execution.</h2>
      <p className="section-copy max-w-3xl">
        I&apos;m Raman Katiyar, a Computer Science student building modern web products with a strong
        focus on frontend quality, performance, and maintainable architecture. I enjoy taking ideas
        from rough concepts to polished interfaces that feel professional and usable.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {localStats.map((item) => (
          <AnimatedCounter
            key={item.label}
            value={Number.parseInt(item.value, 10)}
            suffix={item.value.replace(/[0-9]/g, '')}
            label={item.label}
          />
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-brand">Professional introduction</p>
          <p className="mt-4 text-base leading-8 text-white/[0.72]">
            My work sits at the intersection of interface design and frontend engineering. I like
            products that feel minimal, intentional, and easy to trust. That means strong spacing,
            clean typography, careful interactions, and code structures that are simple to extend.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-white/[0.36]">Experience highlights</p>
              <p className="mt-3 text-lg font-semibold text-white">Project-first learning approach</p>
              <p className="mt-2 text-sm text-white/[0.58]">Hands-on builds across portfolio, booking, and fraud-analysis concepts.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-white/[0.36]">Tech focus</p>
              <p className="mt-3 text-lg font-semibold text-white">React, Tailwind, JavaScript, MongoDB</p>
              <p className="mt-2 text-sm text-white/[0.58]">Balanced across interface work, APIs, and structured problem solving.</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-brand">Working style</p>
          <div className="mt-6 space-y-5">
            {[
              'Design interfaces with strong hierarchy and generous negative space.',
              'Keep component systems modular so the UI can scale without clutter.',
              'Treat performance and readability as product quality, not extras.',
              'Use subtle motion to support flow instead of distracting from content.',
            ].map((point) => (
              <div key={point} className="flex gap-4 rounded-[1.5rem] border border-white/8 bg-black/20 p-4">
                <div className="mt-1 h-2.5 w-2.5 rounded-full bg-brand" />
                <p className="text-sm leading-7 text-white/[0.68]">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
