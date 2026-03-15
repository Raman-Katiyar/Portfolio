import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const timeline = [
  {
    year: '2024 - 2028',
    title: 'B.Tech in Computer Science & Engineering',
    meta: 'Academic journey',
    description:
      'Developing a solid engineering base with strong attention to data structures, algorithms, software fundamentals, and product-oriented development.',
  },
  {
    year: 'Hackathon Experience',
    title: '24-Hour Live Hackathon Participant',
    meta: 'PW Institute of Innovation',
    description:
      'Designed and developed a money fraud detector prototype under time pressure, sharpening collaborative problem solving and rapid execution skills.',
  },
  {
    year: 'Ongoing',
    title: 'Continuous Project Building',
    meta: 'Self-driven learning',
    description:
      'Regularly building practical software projects to improve frontend craft, backend awareness, debugging ability, and production readiness.',
  },
];

export default function Experience() {
  const { ref, controls, variants } = useScrollAnimation();

  return (
    <motion.section
      id="experience"
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className="section-shell py-20"
    >
      <p className="section-kicker">Experience</p>
      <h2 className="section-heading">A timeline focused on rapid growth, practical projects, and engineering depth.</h2>
      <p className="section-copy">
        While still early in the journey, the emphasis has been on real build time, hands-on learning,
        and turning theory into shippable work.
      </p>

      <div className="mt-10 space-y-6">
        {timeline.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:grid-cols-[180px_1fr]"
          >
            <div>
              <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
                {item.year}
              </span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.meta}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
