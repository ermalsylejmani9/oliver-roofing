# Oliver Roofing Services Ltd

Marketing website for **Oliver Roofing Services Ltd**, a roofing contractor in Colchester, Essex.

🔗 **Live:** https://oliver-roofing.vercel.app

## About

A light, editorial, image-forward single-page site (warm paper + professional navy, Fraunces serif). Built to win residential roofing enquiries — flat roofs, felt & insulated systems, re-roofing and repairs — with a phone-first conversion path and a strong trust/reviews story.

- **Business:** Oliver Roofing Services Ltd
- **Location:** 31 Bullfinch Cl, Longridge Park, Colchester CO4 3FQ
- **Phone:** 07799 832981

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- React 19 + TypeScript
- [Framer Motion](https://www.framer.com/motion/)
- CSS custom properties for design tokens
- Deployed on [Vercel](https://vercel.com)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint |

## Structure

```
app/            App Router entry (layout, page, globals)
components/     Section components (Hero, Services, Showcase, Reviews, …)
lib/            Shared image references
public/         Static assets
```

## Deployment

Pushes to `main` deploy automatically via Vercel's Git integration. The build is fully static and needs no environment variables.
