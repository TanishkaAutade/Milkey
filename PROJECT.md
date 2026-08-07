# MILKEY — Project Reference
> Static reference doc. Read once per session if unfamiliar with the project; rarely changes.
> For current build status, see PROGRESS.md instead — don't re-read this file every session unless onboarding fresh.

## Brand
- Name: MILKEY | Tagline: "Farm To Family"
- Mascot: MILKU — premium Pixar-style baby calf. Elegant, never childish. Friendly guide throughout site.
- Positioning: NOT a sweet shop. A luxury international dairy brand (Apple × Pixar × premium food brand). "We are selling memories, not sweets."
- Emotional arc: Fresh Farm → Pure Milk → Traditional Craftsmanship → Premium Sweets → Happy Families

## Colors (Tailwind tokens — define in tailwind.config as `milkey-*`)
| Token | Hex | Use |
|---|---|---|
| primary-blue | #4F7DF3 | Primary brand |
| secondary-blue | #7BA9FF | Accents, gradients |
| milk-white | #FFFFFF | Base |
| warm-cream | #FFF8EF | Section backgrounds |
| soft-beige | #F8F2E7 | Section backgrounds alt |
| gold-accent | #D4AF37 | Premium accents, CTAs, hover glow |
| text-navy | #1E2B4A | Primary text |
| light-gray | #F5F7FB | Subtle backgrounds |

## Typography
- Headings: Poppins ExtraBold
- Body: Inter
- Buttons: SemiBold
- Principle: large type, generous line-height, Apple-level spacing

## Design Principles (non-negotiable)
- Minimal, luxury, lots of white space — every section "breathes"
- Glassmorphism, soft shadows, rounded corners, floating UI
- No clutter, no unnecessary copy
- Never make Milku childish or cartoonish-cheap
- Motion should feel cinematic, not gimmicky — restraint over excess

## Tech Stack (phase-gated — don't install everything in Phase 0)
- Core: Next.js (App Router), TypeScript, TailwindCSS, ShadCN UI
- Typography: Self-hosted local fonts (`next/font/local` in `app/fonts/`) — Poppins & Inter (bypasses build-time network dependency on Google Fonts)
- Motion (Phase 4+): Framer Motion, GSAP, Lenis smooth scroll
- 3D (Phase 5 only, isolated/lazy-loaded): Three.js, React Three Fiber, Spline
- Deploy target: Vercel

## Asset Inventory
> User has real assets ready: mix of Spline scenes, GLB/GLTF models, illustrations, and photos.
> Fill in actual paths/links here as assets are added to the repo, e.g. `/public/assets/milku/...`
- [ ] Milku illustrations (hero, hover states, speech-bubble poses)
- [ ] Milku 3D model / Spline scene
- [ ] Product 3D models (bottle, sweets) or Spline scene
- [ ] Product photography (Rasmalai, Kalakand, Milk Cake, Malai Peda, Gulab Jamun, Basundi, Shrikhand, Paneer, Ghee, Flavoured Milk)
- [ ] Gallery images
- [ ] Logo files

## Folder Structure Convention
```
/app                 → routes (Next.js App Router)
/components/ui       → ShadCN primitives
/components/sections → homepage/page sections (Hero, About, WhyMilkey, etc.)
/components/milku    → Milku-specific components (isolated, swappable)
/components/3d       → Three.js/Spline components (lazy-loaded, isolated)
/lib                 → utils, constants, animation configs
/public/assets        → all media
```

## Sitemap
- `/` Home (Hero, 3D bottle, Milku intro, About timeline, Why Milkey, Products, Milku Recommends, Process, Gallery, Reviews, Instagram, Store Locator, Footer)
- `/products` Product listing
- `/products/[slug]` Product detail (description, ingredients, nutrition, gallery)
- `/about` Brand story, timeline, philosophy
- `/contact` Contact form + Milku
- `/404` Milku searching for the page

## Copy Bank (from original brief — reuse verbatim, don't regenerate)
- Hero headline: "Freshness Crafted with Love"
- Hero subheading: "From Farm To Family"
- Hero CTAs: "Explore Products" / "Visit Store"
- Milku speech bubbles: "Welcome to Milkey." / "Freshness begins here." / "Ready for something sweet?"
- 404: "Oops... This page wandered off to the farm."

## Hard Rules For Any Agent
1. Don't touch Three.js/Spline until Phase 5. Static/placeholder hero first.
2. Don't regenerate brand colors, copy, or fonts — pull from this file.
3. Performance budget matters — check PROGRESS.md for current Lighthouse baseline before adding animation.
4. Update PROGRESS.md at the end of every session, however small.
