import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

const Skills = React.memo(function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.65 }}
      className="site-shell reveal-section py-24"
    >
      <p className="section-kicker">Skills</p>
      <h2 className="section-heading max-w-4xl">A clean technical stack across frontend, backend, data, and daily workflow tools.</h2>
      <p className="section-copy">
        Each group is displayed as a minimal card so the section stays easy to scan while still feeling structured and premium.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {skillCategories.map((category, categoryIndex) => (
          <motion.article
            key={category.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: categoryIndex * 0.08 }}
            className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7"
          >
            <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{category.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {category.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-[1.5rem] border border-white/8 bg-black/20 p-4 transition-transform"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-white/85">
                    {skill.icon}
                  </div>
                  <p className="mt-5 text-base font-medium text-white">{skill.name}</p>
                </motion.div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
});

export default Skills;
