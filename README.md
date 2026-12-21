# GUULAK! — A Feast for the Senses

A Korean-inspired, vibrant company profile + interactive menu concept, built with **Next.js App Router, TypeScript, Tailwind CSS v4 and GSAP**.

## Getting started

Node.js 20+ recommended.

\`\`\`bash
npm install
npm run dev
npm run build
\`\`\`

Open http://localhost:3000.

## Pages

- \`/\` — Korean Street Pop homepage (Bold Pop Editorial, Soft Neo-Brutalism) with scroll-linked mascot and reviews
- \`/menu\` — interactive searchable/filterable menu preview
- \`/about\`, \`/outlets\`, \`/gallery\`, \`/contact\` — company profile supporting pages

## Brand compliance

Uses the color tokens specified on page 12 of *Brand Guidelines – Guulak.pdf*:
Sun Yellow \`#FFD751\`, Guulak Orange \`#FC983C\`, Warm White \`#FFFFFF\`, Golden Orange \`#FAA718\`, Charcoal \`#333333\`.

The official brand uses **Monument Ultra Bold** and **Monument Regular**. Typeface files are **not bundled**; add licensed fonts to \`public/fonts/\` and enable \`@font-face\` in \`src/app/globals.css\`. Logo, three mascot poses, and photography are extracted from the supplied brand guidelines and stored as optimized local WebP files under public/guulak/.

### Content readiness

- Homepage uses official guideline imagery. Confirm current menu names, availability, and prices before launch.
- Customer reviews are data-driven; add only verified, approved real reviews to customerReviews in src/data/site.ts. An honest empty state appears until supplied.
- Outlet count (6) is from the guidelines, but addresses and opening hours are not given.
- Contact is scaffolded until verified information arrives; gallery now uses guideline photography.
- Search indexing is intentionally disabled; replace \`metadataBase\` and enable indexing at production launch.

## Engineering notes

- GSAP animations are client-only and use context cleanup.
- Reduced-motion preference is respected for entrance animations and CSS.
- Product content is isolated in \`src/data/site.ts\`.
- Homepage content is rendered through reusable components.
- Pull request should be reviewed before merging to \`main\`.
