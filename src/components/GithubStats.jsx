import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function GithubStats({ github }) {
  const { ref, controls, variants } = useScrollAnimation();

  const metrics = [
    {
      label: 'Public repositories',
      value: github.stats.publicRepos,
    },
    {
      label: 'Total stars',
      value: github.stats.totalStars,
    },
    {
      label: github.stats.contributionLabel,
      value: github.stats.contributions,
    },
    {
      label: 'Followers',
      value: github.stats.followers,
    },
  ];

  return (
    <motion.section
      id="github"
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className="section-shell py-20"
    >
      <p className="section-kicker">GitHub Stats</p>
      <h2 className="section-heading">Live coding signals sourced from the GitHub API.</h2>
      <p className="section-copy">
        Repository counts, stars, language trends, and contribution activity update from GitHub automatically.
        Adding a personal access token enables exact yearly contribution totals.
      </p>

      {github.error ? (
        <div className="mt-8 rounded-3xl border border-rose-400/20 bg-rose-400/10 p-5 text-sm text-rose-100">
          {github.error}
        </div>
      ) : null}

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="glass-panel rounded-3xl p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{metric.label}</p>
            <p className="mt-4 text-4xl font-bold text-white">
              {github.loading ? '...' : metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel rounded-[2rem] p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Top languages</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">Technology signals across recent repositories</h3>
            </div>
            <a
              href="https://github.com/Raman-Katiyar"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-cyan-100 transition hover:text-white"
            >
              Open GitHub
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {github.loading ? (
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                Loading language data...
              </span>
            ) : github.stats.topLanguages.length > 0 ? (
              github.stats.topLanguages.map((language) => (
                <span
                  key={language.name}
                  className="rounded-full border border-white/10 bg-slate-950/35 px-4 py-2 text-sm font-medium text-slate-100"
                >
                  {language.name} · {language.score}
                </span>
              ))
            ) : (
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                No language data available.
              </span>
            )}
          </div>
        </div>

        <div className="glass-panel rounded-[2rem] p-7">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">What this means</p>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
            <p>
              The portfolio is connected to live GitHub data so the profile stays current without manually updating counts.
            </p>
            <p>
              Contribution totals use GitHub GraphQL when a token is provided. Without one, the interface falls back to recent public activity from the REST API.
            </p>
            <p>
              Language ranking is based on repository language signals and star-weighted presence to keep the summary fast and API-efficient.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
