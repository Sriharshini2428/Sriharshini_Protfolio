# Alex Chen — Developer Portfolio

A production-ready, single-page developer portfolio built with **React 18**, **Tailwind CSS v3**, and **Framer Motion v11**. Features cinematic animations, glassmorphism design, and Awwwards-level quality.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)

## ✨ Features

- **Cinematic Hero** — Particle system, floating orbs, typewriter effect, staggered load sequence
- **Glassmorphism Design** — Dark theme with frosted glass cards, gradient borders, and glow effects
- **Smooth Animations** — Scroll-triggered reveals, 3D tilt cards, spring physics cursor
- **Fully Responsive** — Optimized for 375px to 1920px+ viewports
- **Accessible** — Semantic HTML, ARIA labels, keyboard navigation, reduced motion support
- **Performance** — Lazy-loaded sections, canvas particle system with RAF, tree-shaken imports
- **SEO Ready** — Meta tags, Open Graph, Twitter cards, proper heading hierarchy

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── animations/
│   └── variants.js          # Reusable Framer Motion animation variants
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx       # Fixed nav with scroll spy & mobile menu
│   │   ├── Footer.jsx       # Minimal footer with social links
│   │   └── Layout.jsx       # Root wrapper (cursor, glow, back-to-top)
│   ├── sections/
│   │   ├── Hero.jsx         # Full-screen hero with particles
│   │   ├── About.jsx        # Bio, stats, and timeline
│   │   ├── Skills.jsx       # Filterable skill grid with progress bars
│   │   ├── Projects.jsx     # Project cards with 3D tilt & modal
│   │   ├── Experience.jsx   # Vertical timeline with scroll animation
│   │   ├── Achievements.jsx # Certifications & badge grid
│   │   └── Contact.jsx      # Contact form with validation
│   └── ui/
│       ├── AnimatedCursor.jsx # Custom dot + ring cursor
│       ├── BrandIcons.jsx     # GitHub, LinkedIn, Twitter SVG icons
│       ├── GlowCard.jsx       # Mouse-tracking glow card
│       ├── Modal.jsx          # Animated fullscreen modal
│       ├── ParticleField.jsx  # Canvas particle system
│       ├── ScrollProgress.jsx # Top scroll progress bar
│       └── TypeWriter.jsx     # Typing effect component
├── data/
│   ├── achievements.js      # Certifications & stats
│   ├── experience.js        # Work experience & timeline
│   ├── projects.js          # Project details & tech stacks
│   └── skills.js            # Skills by category with levels
├── hooks/
│   ├── useInView.js         # IntersectionObserver hook
│   ├── useMousePosition.js  # Mouse tracking hook
│   └── useScrollProgress.js # Page scroll progress hook
├── utils/
│   └── constants.js         # Nav links, social URLs, personal info
├── App.jsx                  # Root component with lazy loading
├── index.css                # Tailwind + custom component styles
└── main.jsx                 # Entry point
```

## 🎨 Replacing Dummy Data

All content is centralized in the `src/data/` and `src/utils/constants.js` files:

1. **Personal info** — Edit `src/utils/constants.js` (name, roles, email, links)
2. **Projects** — Edit `src/data/projects.js` (add/remove/modify projects)
3. **Skills** — Edit `src/data/skills.js` (update categories and proficiency levels)
4. **Experience** — Edit `src/data/experience.js` (jobs, education, timeline)
5. **Achievements** — Edit `src/data/achievements.js` (certifications, stats)
6. **Resume** — Place your PDF at `public/resume.pdf`

## 🚢 Deploy to Vercel

### Option 1: Git Integration
1. Push your repo to GitHub
2. Import at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Vite — just click Deploy

### Option 2: CLI
```bash
npm i -g vercel
vercel
```

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI components with hooks |
| Tailwind CSS v3 | Utility-first styling |
| Framer Motion v11 | Animations & transitions |
| Lucide React | UI icons |
| Vite | Build tool & dev server |

## 📄 License

MIT © Alex Chen
