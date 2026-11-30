# Sci-π — Official Website

The official website of **Sci-π**, the Science and Mathematics organization of
Agusan National High School (ANHS), Butuan City.

> Where science meets curiosity.

## Built with

- React 19 + TypeScript
- Vite
- HeroUI v3 + Tailwind CSS v4
- React Router
- Fraunces, Manrope, and JetBrains Mono (Google Fonts)

## Pages

| Route | Content |
| --- | --- |
| `/` | Landing page, mission, values, programs, officers, news, membership |
| `/about` | About the organization, mission & vision, core values, advisers |
| `/objectives` | Goals and objectives, who the organization serves |
| `/activities` | Six program areas, photo gallery with lightbox, news & events |
| `/organization` | Executive officers, committees, grade representatives, membership |
| `/constitution` | Preamble, key provisions, governance, downloadable PDF |
| `/contact` | Contact channels, PRO details, location map, quick links |

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Deployment

**Live site:** https://scipi-anhs.pages.dev

### Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist --project-name scipi-anhs
```

The project uses `public/_redirects` for SPA routing and `public/_headers`
for baseline security headers.

### Vercel

The repository also includes `vercel.json` with a SPA rewrite, so the same
build can be deployed to Vercel:

```bash
vercel --prod
```

## Content & assets

- Organization content is based on the official Sci-π website structure,
  Constitution, and By-Laws (AY 2026–2027).
- Brand palette (crimson, gold, cream) matches the organization's official
  Facebook cover and Science Fair materials.
- Organization photographs include Science Fair 2026 and the Sci-π photo album.
- The downloadable Constitution PDF is included at
  `public/docs/sci-pi-constitution-by-laws-2026-2027.pdf`.
- The full photo album is linked from the gallery section.

## Project structure

```
src/
  components/   UI, header, footer, orbital, gallery, theme
  data/         Organization content, officers, activities, values
  lib/          Small helpers
  pages/        Route-level pages
  index.css     Tailwind + HeroUI theme and custom styles
public/
  docs/         Constitution PDF
  gallery/      Optimized WebP organization photos
```
