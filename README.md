(https://portfolio-rho-eosin-39.vercel.app)
# Portfolio — React + Tailwind + Framer Motion

A premium, minimal portfolio for a UI/UX designer · front-end developer · beginner ML engineer.

## Design system

- **Palette:** near-black ink (`#0B0E13`) and warm ivory paper (`#F7F4EC`) bands alternate down the
  page, with a single signal-teal accent (`#4FD1C5`) — see `tailwind.config.js`.
- **Type:** Fraunces (display), Inter (body), JetBrains Mono (labels/eyebrows).
- **Signature motif:** the hero's three overlapping glass panels ("UI/UX", "Front-End", "AI/ML")
  and the recurring blueprint-style corner ticks on cards, echoing the idea of an engineer who
  designs.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalize it

Almost everything content-related lives in `src/data/`:

- `siteConfig.js` — name, role, tagline, email, social links, CV path, About copy.
- `projects.js` — project cards + full case-study fields for `/projects/:slug` pages.
- `skills.js`, `experience.js`, `certifications.js` — the rest of the content.

Drop your real CV PDF at `public/cv/` and update `cvUrl` in `siteConfig.js`. Swap any
`<PlaceholderImage />` for a real `<img>` once you have photography/screenshots — it keeps the
same corner-tick styling if you pass `className="tick-corners ..."`.

## Notes

- Routing is client-side (`react-router-dom`); deploy with a host that rewrites all paths to
  `index.html` (Vercel/Netlify do this by default for SPAs).
- Reduced-motion users automatically get animations disabled (see `src/index.css`).
- Update the meta tags and `og:` description in `index.html` for SEO before deploying.
