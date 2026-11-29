# Arun Gupta — Portfolio

A premium, highly-animated personal portfolio built with React, Vite, TailwindCSS, Framer Motion and GSAP. No backend, no database — content lives in `src/data/*.js` and the contact form hands off to WhatsApp.

## Tech Stack

- **React 19 + Vite** — build tooling
- **TailwindCSS v4** — styling, via `@theme` design tokens in `src/index.css`
- **Framer Motion** — micro-interactions, page transitions, scroll reveals
- **GSAP + ScrollTrigger** — scroll-scrubbed parallax and a clip-path hero text reveal, kept in sync with Lenis
- **Lenis** — smooth scrolling
- **React Router** — routing (single page + catch-all 404)
- **Recharts** — the interactive skills radar chart (lazy-loaded)
- **Swiper** — testimonials carousel (lazy-loaded)
- **react-icons** — iconography
- **react-helmet-async** — per-page SEO tags

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint       # oxlint
```

Requires Node 18+.

## Project Structure

```
src/
  components/
    layout/      # Navbar, Footer, AuroraBackground, CustomCursor, CommandMenu, Loader...
    ui/           # Reusable primitives: Button, GlassCard, Reveal, SectionHeading, Badge...
    sections/     # One file per homepage section (Hero, About, Projects...)
    projects/     # ProjectCard + ProjectModal (case study)
  data/           # Plain-data content: profile, timeline, skills, projects, testimonials, blog
  hooks/          # useTheme (via context), useLenis, useTypewriter, useCountUp, useGsap*
  context/        # ThemeContext (dark/light, system-aware, persisted)
  lib/            # iconMap (string→icon registry), whatsapp.js (wa.me link builder)
  pages/          # Home, NotFound
public/
  resume/         # Downloadable resume PDF
  robots.txt, sitemap.xml, manifest.json, favicons
```

## Editing Content

Everything content-related lives in `src/data/`:

| File | Controls |
|---|---|
| `profile.js` | Name, taglines, bio, contact info, social links, WhatsApp number, resume path |
| `timeline.js` | Education / certifications / achievements timeline |
| `skills.js` | Tech stack groups, marquee strip, radar chart values |
| `projects.js` | Project cards, filters, case-study content |
| `testimonials.js` | Testimonial carousel (currently sample content — swap in real quotes as they're collected) |
| `blog.js` | Blog preview cards |
| `achievements.js` | Animated stat counters |

To swap the WhatsApp number the contact form messages, edit `whatsappNumber` in `profile.js` (digits only, country code first, no `+` or spaces).

To replace project screenshots, swap the Unsplash URLs in `projects.js` for your own image paths (drop files in `public/images/` and reference them as `/images/your-file.jpg`).

## Notable Implementation Details

- **Theme toggle**: deliberately *does not* use the View Transitions API. In testing, `document.startViewTransition()`'s update callback intermittently never fired (a browser-level timing quirk) which made the toggle silently fail on a meaningful fraction of clicks. A plain state update + the CSS transitions already defined in `index.css` is used instead — 100% reliable beats a fancier failure mode.
- **GitHub stats**: rendered via the public `github-readme-stats` / `streak-stats` image services (see `GithubStats.jsx`) — no API keys, no backend, and it reflects the real live GitHub profile.
- **Contact form**: client-side validation only, then builds a prefilled `wa.me` link (`src/lib/whatsapp.js`) and opens it — no server, no data storage.
- **Command menu**: `Ctrl/Cmd + K` opens a searchable palette for navigation + quick actions (`CommandMenu.jsx`).
- **Performance**: the Recharts radar chart and the Swiper testimonials carousel are both lazy-loaded (`React.lazy` + `Suspense`) since they're the two heaviest dependencies and aren't needed for the initial paint.

## Deployment

Static output — deploy `dist/` to Vercel, Netlify, GitHub Pages, or any static host.

```bash
npm run build
# upload the dist/ folder, or connect the repo to Vercel/Netlify
# (build command: npm run build · output dir: dist)
```

Before going live, update `og-image.jpg`'s referenced domain and the `canonical`/`og:url` values in `index.html`, and the URLs in `public/sitemap.xml`, to your real deployed domain.
