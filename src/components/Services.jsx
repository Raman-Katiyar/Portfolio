import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data/projects';

const Services = React.memo(function Services() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.65 }}
      className="site-shell reveal-section py-24"
    >
      {/* Service cards are intentionally minimal so the portfolio stays premium, not sales-heavy. */}
      <p className="section-kicker">Services</p>
      <h2 className="section-heading max-w-4xl">A focused set of frontend and product services for modern digital work.</h2>
      <p className="section-copy max-w-3xl">
        The section is easy to customize: edit the `services` array in `src/data/projects.js` to change titles or descriptions.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -5 }}
            className="perf-card rounded-[2rem] border border-white/10 bg-white/[0.03] p-7"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 font-display text-lg font-semibold text-white">
              0{index + 1}
            </div>
            <h3 className="mt-8 text-2xl font-semibold text-white">{service.title}</h3>
            <p className="mt-4 text-sm leading-7 text-white/[0.62]">{service.description}</p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
});

export default Services;