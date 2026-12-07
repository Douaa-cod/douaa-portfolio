# Douaa Yazidi — Portfolio

Personal portfolio of **Douaa Yazidi**, Full Stack Web Developer & Consultant based in Île-de-France, specializing in PHP, WordPress, JavaScript, React.js and Node.js. Built as a fast, bilingual (EN/FR), light/dark single-page application.

**Live site:** https://www.douaayazidi.com/

---

## Overview

A single-page React application presenting Douaa's profile, professional experience, technical expertise, project portfolio, freelance services, and contact information — designed to read like a premium, recruiter-friendly profile rather than a static CV.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) (class-based dark mode) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide React](https://lucide.dev/) |
| State | React Context API (no external state library) |
| Backend | None — fully static SPA |

## Features

- **Bilingual** — English / French toggle, with all copy centralized in `src/data/translations.js` (no hardcoded UI strings)
- **Light / dark theme** — persisted to `localStorage`, syncs the browser's `theme-color` meta tag
- **Fully responsive** — mobile, tablet, and desktop layouts
- **Animated sections** — scroll-triggered reveals via Framer Motion
- **SEO-ready** — per-language `<title>`/meta description sync, Open Graph + Twitter Card tags, JSON-LD `Person` schema, `robots.txt`
- **Accessible** — semantic HTML, localized `aria-label`s, keyboard-navigable controls, WCAG AA color contrast

## Project Structure

```
src/
  components/     # One component per section (Header, Hero, About, Timeline, Skills, Projects, Services, Contact, Footer)
  context/        # ThemeContext (dark/light) and LanguageContext (en/fr)
  data/           # Structural data (experiences, projects, skills, services) + all translated copy
  lib/            # Shared utilities (Framer Motion variant factories)
  App.jsx, main.jsx, index.css
public/           # Static assets served as-is (favicon, robots.txt)
```

## Installation

Requires [Node.js](https://nodejs.org/) 18+ and npm.

```bash
git clone https://github.com/Douaa-cod/douaa-portfolio.git
cd douaa-portfolio
npm install
```

## Development

```bash
npm run dev
```

Starts the Vite dev server with hot module reload at `http://localhost:5173`.

## Build

```bash
npm run build
```

Produces an optimized production build in `dist/`. Preview it locally with:

```bash
npm run preview
```

## Deployment

### Vercel (recommended)

1. Push the repository to GitHub.
2. Import the project on [vercel.com](https://vercel.com).
3. Build command: `npm run build` — Output directory: `dist`.

### Netlify

1. Import the repository on [netlify.com](https://netlify.com).
2. Build command: `npm run build` — Publish directory: `dist`.

### Static server (Nginx)

```bash
npm run build
# upload the contents of dist/ to your server
```

```nginx
server {
    listen 80;
    root /var/www/portfolio/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## License

All rights reserved — see [LICENSE](LICENSE). This code is published for portfolio/demonstration purposes and is not licensed for reuse.

## Contact

- Email: [yazididouaa@gmail.com](mailto:yazididouaa@gmail.com)
- LinkedIn: [douaa-yazidi](https://www.linkedin.com/in/douaa-yazidi-a84862150/)
