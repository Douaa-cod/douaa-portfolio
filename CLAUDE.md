# CLAUDE.md — Douaa Yazidi Portfolio

You are Claude, my senior developer assistant.
Your mission: help me maintain and evolve this professional portfolio — built with React.js + Vite + Tailwind CSS.

---

## 1. Project goal

A personal portfolio for **Douaa Yazidi**, Full-Stack Web Consultant (freelance), specializing in:
- WordPress / PHP / MVC / OOP
- React.js / TypeScript / Node.js / Express
- WooCommerce / PrestaShop / REST APIs
- Performance, SEO, UX, and web deployment

---

## 2. Tech stack

- React 18 + Vite
- Tailwind CSS (`darkMode: 'class'`)
- Framer Motion (animations)
- Lucide React (icons)
- Context API: `ThemeContext` + `LanguageContext`
- No backend

---

## 3. Personal identity

| Field | Value |
|---|---|
| Name | Douaa Yazidi |
| Title | Full-Stack Web Consultant |
| Location | Ariana, Tunisia |
| Email | yazididouaa@gmail.com |
| Phone | +216 51 199 122 |
| LinkedIn | https://www.linkedin.com/in/douaa-yazidi-a84862150/ |

---

## 4. Design system

**Dark mode (default):**
- Background: `#0c0b18` (deep navy) — Tailwind: `bg-page-dark`
- Cards: `.glass` → `bg-white/4 backdrop-blur border-white/8`
- Accent: violet `#8b5cf6` + pink/rose `#ec4899`
- Text primary: `#f0eeff` | muted: `#94a3b8`

**Light mode:**
- Background: `#f9f7ff` (soft lavender-white) — Tailwind: `bg-page-light`
- Cards: `.glass` → `bg-white/75 backdrop-blur border-violet-200/18 shadow`
- Accent: `violet-700` + `pink-600`
- Text primary: `#1e1b2e` | muted: `#64748b`

**Typography:** Space Grotesk + Inter (Google Fonts in index.html)

**Shared CSS utilities** (defined in `src/index.css`, not needing `dark:` prefix):
- `.glass` — glassmorphism card
- `.glass-header` — sticky header glass
- `.text-gradient` — violet→pink gradient text
- `.section-padding` — `py-24` equivalent

---

## 5. Project structure

```
src/
  assets/              # Static assets (place profile photo here)
  components/
    Header.jsx         # Sticky nav + language/theme switchers + mobile menu
    Hero.jsx           # Full-screen hero
    About.jsx          # Bio, stats, education
    Timeline.jsx       # Professional experience
    Skills.jsx         # Expertise grid (6 categories)
    Projects.jsx       # Current Engagements + Featured Projects
    Services.jsx       # Freelance services (6 cards)
    Contact.jsx        # Contact methods
    Footer.jsx         # Copyright + social links
  context/
    ThemeContext.jsx   # dark/light toggle, persists to localStorage
    LanguageContext.jsx # EN/FR toggle, provides `t` object
  data/
    translations.js   # ALL display text — EN and FR
    skills.js         # expertiseCategories[]
    projects.js       # currentEngagements[], featuredProjects[] — structural data (url, tags, status)
    experiences.js    # experiences[] — structural data (company, tags, links)
    services.js       # serviceIcons[] — icon names only
  App.jsx             # Providers + layout
  main.jsx
  index.css           # Tailwind directives + custom utilities
```

---

## 6. Language system (i18n)

- Default language: **English**
- Supported: `en` / `fr`
- Hook: `useLanguage()` → `{ lang, toggleLang, t }`
- All display text lives in `src/data/translations.js`
- Structure: `translations[lang].section.key`
- **Rule: never hardcode display text in components — always use `t.section.key`**

---

## 7. Theme system

- Default theme: **dark**
- Hook: `useTheme()` → `{ theme, toggleTheme }`
- Persisted in `localStorage`
- Mechanism: Tailwind `darkMode: 'class'` — adds/removes `dark` on `<html>`
- Light styles = base Tailwind classes; dark styles = `dark:` prefix
- `.glass`, `.glass-header`, `.text-gradient` handle both modes via CSS `.dark` selector

---

## 8. Navigation

| EN | FR | Anchor |
|---|---|---|
| Home | Accueil | `#hero` |
| About | À propos | `#about` |
| Expertise | Expertise | `#expertise` |
| Work | Projets | `#work` |
| Services | Services | `#services` |
| Contact | Contact | `#contact` |

The **Experience** section (`#experience`) is on the page but intentionally absent from the nav.

---

## 9. Section IDs

| Section | Component | ID |
|---|---|---|
| Hero | Hero.jsx | `hero` |
| About | About.jsx | `about` |
| Experience | Timeline.jsx | `experience` |
| Expertise | Skills.jsx | `expertise` |
| Work | Projects.jsx | `work` |
| Services | Services.jsx | `services` |
| Contact | Contact.jsx | `contact` |

---

## 10. Adding a profile photo

1. Place photo in `src/assets/` (e.g. `photo.jpg`)
2. In `src/components/Hero.jsx`, replace the placeholder block with:

```jsx
import photo from '../assets/photo.jpg'

// Inside the card div, replace the "Placeholder" comment block:
<img src={photo} alt="Douaa Yazidi" className="w-full h-full object-cover" />
```

---

## 11. Updating content

| What to update | Where |
|---|---|
| All text (titles, descriptions, bio) | `src/data/translations.js` |
| Project URLs, tags and status | `src/data/projects.js` |
| Skills list per category | `src/data/skills.js` |
| Experience tags and links | `src/data/experiences.js` |
| Service icons | `src/data/services.js` |

---

## 12. Code rules

- All code, files, variables, functions, props, comments: **English**
- No hardcoded display strings in components
- No unnecessary abstractions or comments
- Framer Motion: use `whileInView` + `viewport={{ once: true }}` for scroll reveals
- Use `motion.div` with `variants` + `staggerChildren` for lists

---

## 13. Local development

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # → dist/
npm run preview    # → preview build locally
```

---

## 14. Deployment

### Vercel (recommended)
1. Push to GitHub
2. Import on vercel.com
3. Build command: `npm run build` | Output: `dist`

### Netlify
1. Import on netlify.com
2. Build command: `npm run build` | Publish: `dist`

### Classic server (Nginx)
```bash
npm run build
# Upload dist/ to server
```
Nginx: `try_files $uri $uri/ /index.html;`
