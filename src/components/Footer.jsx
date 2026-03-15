import React from 'react';

const Footer = React.memo(function Footer() {
  return (
    <footer className="site-shell pb-10 pt-4">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-5 text-sm text-white/[0.42] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Raman Katiyar. Built with React, Tailwind CSS, and Framer Motion.</p>
        <div className="flex items-center gap-4">
          <a href="#home" className="transition hover:text-white">
            Back to top
          </a>
          <a href="https://github.com/Raman-Katiyar" target="_blank" rel="noreferrer" className="transition hover:text-white">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
