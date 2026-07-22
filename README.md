# Elite Fitness Club 🏋️‍♂️

A complete, production-ready premium gym website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, ShadCN-style UI components, **Framer Motion**, **GSAP**, and **Lucide Icons**.

Dark theme, glassmorphism, neon green (`#A3FF12`) accents, bold typography, and smooth scroll-driven animations throughout — inspired by the premium fitness-app aesthetic, built with 100% original design, copy, and code.

> All imagery is sourced from free-to-use Unsplash photos referenced by remote URL. No copyrighted branding, logos, or content are included.

---

## ✨ Features

- **18 fully built pages**: Home, About, Programs, Membership, Personal Training, Trainers, BMI Calculator, Gallery, Testimonials, Pricing, Nutrition, Blog (+ dynamic post pages), FAQ, Contact, Careers, Privacy Policy, Terms, and a custom 404.
- Full-screen animated hero with GSAP entrance timeline
- Sticky, blur-backed navbar with animated mobile menu and dropdown
- Scroll-based reveal animations (Framer Motion) across every section
- Animated statistic counters (GSAP)
- Full-screen animated loading intro
- Scroll progress bar + back-to-top button
- Custom themed scrollbar
- Working **BMI calculator** (metric & imperial, animated result gauge)
- Validated **contact form** (React Hook Form + Zod)
- **Blog** with live search and category filtering, individual post pages with `generateStaticParams`
- Filterable **gallery** with a keyboard-accessible **lightbox**
- Filterable **trainers** directory
- Membership plans with monthly/yearly billing toggle
- Newsletter signup in the footer
- SEO: per-page metadata, Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`
- Fully responsive, accessible (skip link, focus states, semantic markup, `prefers-reduced-motion` support)

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Server Components) |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 + custom design tokens |
| Components | Hand-built ShadCN-style primitives (Radix UI under the hood) |
| Animation | Framer Motion + GSAP |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |

---

## 📂 Project Structure

```
src/
├── app/                      # App Router routes
│   ├── about/
│   ├── blog/
│   │   └── [slug]/           # Dynamic blog post pages
│   ├── bmi-calculator/
│   ├── careers/
│   ├── contact/
│   ├── faq/
│   ├── gallery/
│   ├── membership/
│   ├── nutrition/
│   ├── personal-training/
│   ├── pricing/
│   ├── privacy-policy/
│   ├── programs/
│   ├── terms/
│   ├── testimonials/
│   ├── trainers/
│   ├── layout.tsx            # Root layout (fonts, navbar, footer, metadata)
│   ├── page.tsx               # Homepage
│   ├── not-found.tsx          # Custom 404
│   ├── sitemap.ts             # Dynamic sitemap
│   ├── robots.ts              # robots.txt
│   └── globals.css
├── components/
│   ├── layout/                # Navbar, Footer
│   ├── sections/               # Page-specific sections, grouped by page
│   │   ├── home/
│   │   ├── membership/, programs/, trainers/, bmi/, gallery/, ...
│   ├── shared/                 # FadeIn, SectionHeading, PageHero, Lightbox, etc.
│   └── ui/                     # Reusable primitives: Button, Card, Input, Accordion, Dialog...
├── data/                       # Typed dummy data (trainers, programs, pricing, blog, etc.)
├── hooks/                      # Custom hooks
└── lib/                        # Utilities (cn, formatters)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.18+ (Node 20+ recommended)
- npm 9+

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm run start
```

> **Note:** This project uses `next/font/google` to load the Space Grotesk, Inter, and JetBrains Mono fonts at build time. This requires an internet connection during `npm run build` / `npm run dev`. If you're building in a fully offline/sandboxed environment, swap the font imports in `src/app/layout.tsx` for local fonts or system font stacks.

---

## 🎨 Customization

- **Brand color**: change the neon accent by editing `primary` in `tailwind.config.ts`.
- **Content**: all copy for trainers, programs, pricing, blog, FAQs, gallery, and testimonials lives in `src/data/*.ts` — fully typed, easy to replace with a CMS or API later.
- **Images**: currently pulled from Unsplash via `next/image` remote patterns configured in `next.config.ts`. Swap in your own photography by updating the URLs in the data files or replacing with local files in `/public`.
- **Fonts**: configured in `src/app/layout.tsx` via `next/font/google`.

---

## 🔌 Wiring Up the Contact Form

The contact form (`src/components/sections/contact/contact-form.tsx`) currently simulates a submission. To connect it to a real backend:

1. Create a Next.js Route Handler at `src/app/api/contact/route.ts`.
2. Replace the `setTimeout` simulation in `onSubmit` with a `fetch("/api/contact", { method: "POST", body: JSON.stringify(data) })` call.
3. Forward the payload to your email service (Resend, SendGrid, etc.) or CRM from the route handler.

---

## ☁️ Deployment

This project deploys cleanly to **Vercel** (recommended), Netlify, or any Node.js hosting environment:

```bash
npm run build
npm run start
```

For Vercel: push to a Git repository and import the project at [vercel.com/new](https://vercel.com/new) — zero configuration required.

---

## ♿ Accessibility & Performance

- Semantic landmarks, skip-to-content link, visible focus states
- `prefers-reduced-motion` respected globally
- Images use `next/image` for automatic optimization, lazy loading, and responsive `sizes`
- Static generation (SSG) for all routes for fast first paint

---

## 📄 License

This project was generated as a demo/template. Replace all placeholder content, legal copy (Privacy Policy / Terms), and imagery before using in production.
