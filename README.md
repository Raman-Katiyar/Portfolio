# Raman Katiyar Portfolio Website

A production-ready developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion. The UI is fully responsive, uses a dark glassmorphism aesthetic, and includes live GitHub data integration.

## Features

- Responsive one-page portfolio with sticky navigation and smooth scrolling
- Animated hero section with typing effect and layered gradient background
- About section with animated counters and career summary
- Skills section with animated progress bars
- Projects section with featured case-study cards and live GitHub repositories
- Experience timeline layout
- GitHub stats panel powered by the GitHub API
- Contact form UI that drafts an email in the default mail client
- Ready for deployment to Vercel or Netlify

## Tech Stack

- React + Vite
- JavaScript
- Tailwind CSS
- Framer Motion

## Project Structure

```text
.
├── public/
│   └── favicon.ico                 # Browser favicon
├── src/
│   ├── assets/
│   │   ├── icons/.gitkeep          # Placeholder for future icon assets
│   │   └── images/.gitkeep         # Placeholder for future image assets
│   ├── components/
│   │   ├── About.jsx               # About section with animated counters and profile summary
│   │   ├── Contact.jsx             # Contact form UI and social links
│   │   ├── Experience.jsx          # Timeline-based experience section
│   │   ├── Footer.jsx              # Minimal footer and back-to-top action
│   │   ├── GithubStats.jsx         # GitHub metrics cards and language insights
│   │   ├── Hero.jsx                # Intro section with typing animation and CTAs
│   │   ├── Navbar.jsx              # Sticky responsive navigation bar
│   │   ├── Projects.jsx            # Featured projects and fetched GitHub repositories
│   │   └── Skills.jsx              # Skill cards with animated progress bars
│   ├── data/
│   │   ├── projects.js             # Featured project content
│   │   └── skills.js               # Skill category and proficiency data
│   ├── hooks/
│   │   └── useScrollAnimation.js   # Shared scroll-reveal animation hook
│   ├── App.jsx                     # Main application shell and GitHub API integration
│   ├── index.css                   # Global Tailwind styles, theme, and reusable utility classes
│   └── main.jsx                    # React entry point
├── .env.example                    # Optional GitHub token example for exact contribution counts
├── .gitignore                      # Common ignore rules
├── index.html                      # Vite HTML entry document
├── package.json                    # Project scripts and dependencies
├── postcss.config.js               # PostCSS config for Tailwind
├── tailwind.config.js              # Tailwind theme extensions
└── README.md                       # Setup, file overview, and deployment guide
```

## Local Development

1. Open a terminal in the project root directory.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

## Optional GitHub Token

The site works without a GitHub token for public repository data. To enable exact current-year contribution totals:

1. Copy `.env.example` to `.env`.
2. Set `VITE_GITHUB_TOKEN` to a GitHub personal access token with `read:user` access.
3. Restart the dev server.

## Customization

- Update profile text in `src/components/Hero.jsx`, `About.jsx`, and `Contact.jsx`.
- Update featured work in `src/data/projects.js`.
- Update skill levels in `src/data/skills.js`.
- Replace the placeholder LinkedIn URL if your public profile URL differs.

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Keep the root directory as the repository root.
4. Add `VITE_GITHUB_TOKEN` in Vercel environment variables if needed.
5. Deploy. Vercel will detect the Vite app automatically.

### Netlify

1. Push the project to GitHub.
2. Create a new site from Git in Netlify.
3. Leave the base directory empty so Netlify builds from the repository root.
4. Use `npm run build` as the build command and `dist` as the publish directory.
5. Add `VITE_GITHUB_TOKEN` as an environment variable if needed, then deploy.

## Notes

- GitHub repository counts, stars, languages, and recent public activity are fetched live from the GitHub API.
- Exact yearly contribution totals require the optional token because GitHub does not expose that data through unauthenticated REST endpoints.
- The contact form is intentionally frontend-only and opens the user’s default mail client.
