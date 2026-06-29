# Pixel Studio — Design Agency Homepage

A modern, responsive design agency homepage built for the Weboin Technologies Next.js Developer Internship task evaluation.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)

## Live Demo

> Deploy on Vercel and add your live URL here

## Features

- **Hero Section** — animated gradient background, tagline, CTA buttons, stats row
- **Services Section** — 4 service cards with icons and hover animations
- **Portfolio Section** — 6-project responsive grid with image hover effects
- **Contact Section** — form with validation, loading state, and success message
- **Dark / Light mode** — toggle powered by `next-themes`
- **Fully responsive** — mobile, tablet, and desktop layouts
- **SEO optimised** — metadata, Open Graph, and Twitter card tags
- **Image optimisation** — via `next/image` with lazy loading and WebP conversion
- **Scroll animations** — Framer Motion `whileInView` animations
- **Sticky navbar** — transparency on top, blur on scroll, mobile hamburger menu

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| React 19 | Component model |
| TypeScript 5 | Type safety |
| Tailwind CSS 3 | Utility-first styling |
| Framer Motion | Scroll and mount animations |
| React Hook Form | Form handling and validation |
| Lucide React | Icon library |
| next-themes | Dark mode |
| Vercel | Deployment |

## Getting Started

### Prerequisites

- Node.js 18 or above
- npm 9 or above

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/design-agency.git
cd design-agency

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## Folder Structure

```
design-agency/
├── app/
│   ├── globals.css          # Global styles + Tailwind directives
│   ├── layout.tsx           # Root layout: fonts, metadata, providers
│   └── page.tsx             # Homepage — imports all sections
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── PortfolioSection.tsx
│   │   └── ContactSection.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── PortfolioCard.tsx
│   │   └── SectionTitle.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeProvider.tsx
│   └── ThemeToggle.tsx
├── constants/
│   ├── services.ts          # Service card data
│   ├── portfolio.ts         # Portfolio project data
│   └── nav.ts               # Navigation links
├── hooks/
│   └── useScrolled.ts       # Scroll detection hook
├── lib/
│   └── utils.ts             # cn() Tailwind class merge helper
├── utils/
│   └── index.ts             # General utility functions
├── types/
│   └── index.ts             # TypeScript interfaces
└── public/
    └── images/              # Static assets
```

## Deployment on Vercel

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **Add New Project** and select your repository
4. Click **Deploy** — Vercel auto-detects Next.js (no config needed)
5. Your live URL will be ready in ~2 minutes

## Assumptions & Notes

- Contact form uses simulated submission (1.2s delay). Wire `EmailJS` for real email delivery.
- Portfolio images are sourced from Unsplash (free license, no attribution required for demo use).
- Dark mode is the default theme.

## Future Improvements

- [ ] Wire contact form to EmailJS for real email delivery
- [ ] Add individual project case study pages
- [ ] Add a blog / articles section
- [ ] Implement page transition animations
- [ ] Add a testimonials carousel section
- [ ] Unit tests with Jest + Testing Library

## Author

Built as a task-based evaluation for Weboin Technologies Pvt Ltd Next.js Developer Internship.
