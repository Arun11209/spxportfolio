# Portfolio Upgrade — Arun Gupta (Digital Marketing & Brand Growth)

This is the **same project** as before, transformed in place — same Vite + React
stack, same Netlify deployment flow. Nothing was rebuilt from scratch.

## What changed

- **Positioning** → Digital Marketing, SEO, Social Media & Brand Growth (tech kept
  as a competitive edge), from the new résumé + Career Vidya JD.
- **Architecture** → real multi-page routing with its own URL per page:
  `/` · `/work` · `/work/:slug` · `/case-studies` · `/case-studies/:slug` ·
  `/about` · `/experience` · `/contact` (+ 404). No more single-scroll page.
- **Colour system** → Cream `#F4F0E6` / Off-Black `#171717` / Burnt Orange `#D96C3F`
  on a 60-30-10 ratio (see `src/index.css`). Old navy/blue-violet theme and the
  light/dark toggle were removed in favour of page-specific backgrounds.
- **Reusable project system** → `ProjectCard`, `ProjectGrid`, `ProjectCategoryFilter`,
  `ProjectDetail` page. Data in `src/data/projects.js`.
- **Video system** → `VideoPlayer`, `VideoCard`, `VideoGrid`, `FeaturedVideo`,
  `VideoLightbox`. Supports 9:16 / 16:9 / 1:1, local MP4 and YouTube, lazy-loaded,
  no sound autoplay. Data in `src/data/videos.js`. Your sample video is the first
  entry (TIRI Systems brand film).
- **Case studies** → editorial report layout, data in `src/data/caseStudies.js`.
- **Résumé** → new PDF at `public/resume/Arun-Gupta-Digital-Marketing-Resume.pdf`,
  wired to every download button (navbar, hero, about, footer).
- **Contact** → the form opens **WhatsApp** (app on mobile, WhatsApp Web on desktop)
  with the visitor's name, email, subject and message pre-filled to your number —
  they just press Send. Number lives in `src/data/profile.js` (`whatsappNumber`,
  country code without "+"). No backend or form service needed.
- **Intro loader** → `src/components/layout/Loader.jsx`: 0 → 100% counter with the
  ARUN GUPTA wordmark, shown once per full page load (shorter on repeat visits,
  near-instant with reduced-motion).
- **Webninjaz** → project + case study + "Selected work" links on the Experience
  timeline, matching the TIRI Systems treatment.
- **SEO** → per-page titles/meta/canonical, rebuilt `sitemap.xml`, `robots.txt`,
  `_redirects` + `netlify.toml` for SPA routing.
- Covers use an on-brand generated `CoverArt` component, so nothing is ever broken —
  drop real images in later (see below).

## How to add your own content later

**A new project** → add an object to `src/data/projects.js`. Only `id`, `slug`,
`title`, `category` are required. Add a `coverImage` path (put the file in
`public/assets/covers/`) or leave it out to use the generated cover.

**A new video** → add an object to `src/data/videos.js` (there's a commented
template at the top). Put MP4s in `public/assets/videos/`, or set `type: "youtube"`
with the YouTube video ID.

**A new case study** → add an object to `src/data/caseStudies.js`. Empty sections
are skipped automatically.

## Run & deploy

```bash
npm install
npm run dev      # local dev
npm run build    # production build → dist/
```

Deploy exactly as before: push to the repo connected to your existing Netlify site,
or drag the `dist/` folder into Netlify. `netlify.toml` sets build command `npm run
build`, publish `dist`, and the SPA redirect.
