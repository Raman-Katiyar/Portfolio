import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';

const Projects = React.memo(function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.65 }}
      className="site-shell reveal-section py-24"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="section-kicker">Projects</p>
          <h2 className="section-heading max-w-4xl">Selected work presented with the same minimal, product-focused sensibility as the rest of the site.</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-white/[0.58]">
          Each card uses simple visual previews, restrained motion, and clear metadata so the work feels professional rather than overstylized.
        </p>
      </div>

      <div className="mt-12 grid gap-6 xl:grid-cols-3">
        {projects.map((project, projectIndex) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.26, delay: projectIndex * 0.06 }}
            className="group perf-card flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]"
          >
            <div className="overflow-hidden border-b border-white/8 bg-black/20">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex h-full flex-col p-7">
              <p className="text-sm uppercase tracking-[0.28em] text-brand">{project.eyebrow}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/[0.62]">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/[0.76]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-3 pt-8">
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="button-secondary">
                  GitHub
                </a>
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="button-primary">
                    Live Demo
                  </a>
                ) : (
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/[0.58]">
                    Demo coming soon
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="https://github.com/Raman-Katiyar"
          target="_blank"
          rel="noreferrer"
          className="button-ghost"
        >
          View More on GitHub
        </a>
      </div>
    </motion.section>
  );
});

export default Projects;
