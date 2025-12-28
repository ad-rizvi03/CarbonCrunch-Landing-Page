# CarbonCrunch Landing

Responsive landing experience built with React, TypeScript, and Vite. The layout mirrors the provided Figma concept and includes extra pages (About, Features, Pricing, Contact) to extend the design system. Styling is driven by CSS variables in src/index.css for quick theme adjustments.

## Quick start
- Prereqs: Node.js 18+ and npm.
- Install: `npm install`
- Dev server: `npm run dev` then open the printed local URL.
- Lint: `npm run lint`
- Production build: `npm run build`
- Preview production build: `npm run preview`

## Pages
- Home `/`
- About `/about`
- Features `/features`
- Pricing `/pricing`
- Contact `/contact`

## Styling notes
- Fonts: Space Grotesk (display) and Manrope (body) are loaded in src/index.css.
- Design tokens: colors, radii, and shadows are defined as CSS variables at the top of src/index.css.
- Components: layout, hero, cards, pricing, and form styles live in src/index.css; routes and page content live in src/App.tsx.

## Deployment
- Vercel: import the repo, keep the default build command (`npm run build`) and output folder (`dist`).
- Netlify: build command `npm run build`, publish directory `dist`.
- GitHub Pages: run `npm run build` and host the dist folder with any static host or via GitHub Actions.

## Responsive verification
- Resize the dev server in your browser to check desktop, tablet, and mobile breakpoints. Key breakpoints: 1080px, 820px, and 640px.
- Capture the three required screenshots (desktop, tablet, mobile) after building or while viewing the dev server.

## Live preview submission
If deploying as part of the assignment, include the public preview URL (Vercel/Netlify/GitHub Pages) and attach the responsive screenshots when submitting.
