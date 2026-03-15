import React, { useState } from 'react';
import { motion } from 'framer-motion';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/Raman-Katiyar',
    icon: (
      <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.46-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.54 1.05 1.54 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.15-4.56-5.1 0-1.13.39-2.05 1.03-2.78-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.06A9.35 9.35 0 0 1 12 6.86c.85 0 1.72.12 2.52.35 1.91-1.33 2.75-1.06 2.75-1.06.55 1.42.2 2.47.1 2.73.64.73 1.03 1.65 1.03 2.78 0 3.96-2.35 4.84-4.58 5.1.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/raman-katiyar/',
    icon: (
      <path d="M6.94 8.5H3.56V20h3.38V8.5Zm.23-3.56a1.97 1.97 0 1 0-3.94 0 1.97 1.97 0 0 0 3.94 0ZM20 13.02c0-3.46-1.85-5.07-4.32-5.07-1.99 0-2.88 1.1-3.38 1.87V8.5H8.92c.04.88 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.68.12-.92.27-.68.88-1.38 1.9-1.38 1.34 0 1.88 1.04 1.88 2.57V20H20v-6.98Z" />
    ),
  },
  {
    name: 'Twitter',
    href: 'https://x.com/',
    icon: (
      <path d="M18.9 2H22l-6.76 7.73L23 22h-6.08l-4.76-6.24L6.7 22H3.59l7.23-8.27L1 2h6.23l4.3 5.68L18.9 2Zm-1.06 18.2h1.69L6.31 3.7H4.49L17.84 20.2Z" />
    ),
  },
  {
    name: 'Email',
    href: 'mailto:ramankatiyar23@gmail.com',
    icon: (
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2.2.5 6.8 5.44L18.8 6H5.2Zm13.3 2.06-5.87 4.7a1 1 0 0 1-1.25 0L5.5 8.06V18a.5.5 0 0 0 .5.5h12a.5.5 0 0 0 .5-.5V8.06Z" />
    ),
  },
];

const Contact = React.memo(function Contact() {
  // Form state for WhatsApp contact flow.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    // Prevent full page reload and handle submit in React.
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    // Basic required-field validation.
    if (!name || !email || !message) {
      setStatus('Please fill in Name, Email, and Message.');
      return;
    }

    setIsSending(true);

    // Build the exact WhatsApp message format requested.
    const rawMessage = `Hello Raman, I contacted you from your portfolio website.\n\nName: ${name}\n\nEmail: ${email}\n\nMessage: ${message}`;

    // Encode text safely for URL query usage.
    const encodedMessage = encodeURIComponent(rawMessage);
    const whatsappURL = `https://wa.me/918400074998?text=${encodedMessage}`;

    // Open WhatsApp chat in a new tab with prefilled message.
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

    setStatus('Opening WhatsApp with your pre-filled message...');

    // Small UI delay for a smoother button state transition.
    window.setTimeout(() => {
      setIsSending(false);
    }, 700);
  }

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.65 }}
      className="site-shell reveal-section py-24"
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="section-kicker">Contact</p>
          <h2 className="section-heading max-w-3xl">Let&apos;s work on something clean, useful, and built with care.</h2>
          <p className="section-copy">
            The form is frontend-only and drafts an email in your default mail client. You can also reach out directly through the social links.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-white/[0.36]">Email</p>
              <a href="mailto:ramankatiyar23@gmail.com" className="mt-3 block text-lg font-semibold text-white">
                ramankatiyar23@gmail.com
              </a>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-white/[0.36]">Phone</p>
              <a href="tel:+918400074989" className="mt-3 block text-lg font-semibold text-white">
                +91 84000 74989
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white/[0.82] transition hover:-translate-y-1"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                  {link.icon}
                </svg>
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm text-slate-300">
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-brand/60"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm text-slate-300">
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-brand/60"
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label className="mt-5 block text-sm text-slate-300">
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-brand/60"
              placeholder="Tell me about the work, timeline, or opportunity."
            />
          </label>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex min-w-[16rem] items-center justify-center gap-2 rounded-full border border-brand/40 bg-brand/90 px-6 py-3 text-sm font-semibold text-black shadow-[0_12px_30px_rgba(120,255,214,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-brand disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSending ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/60 border-t-transparent" />
                  Sending...
                </>
              ) : (
                'Send Message on WhatsApp'
              )}
            </button>
            <p className="text-sm text-white/[0.45]">{status || 'Your message will open in WhatsApp with pre-filled text.'}</p>
          </div>
        </form>
      </div>
    </motion.section>
  );
});

export default Contact;
