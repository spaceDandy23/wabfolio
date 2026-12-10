# KHAYLA — Beyond the Frame

A complete React and TypeScript portfolio for Khayla Jean Ignacio. A scroll-directed camera explores a single procedural creative studio; all professional content remains ordinary, accessible HTML. No remote models, image services, accounts, or API keys are needed.

The visual palette uses apricot paper, burnt-orange accents, amber lighting, and peach upholstery. Sparse four-point stars twinkle around the studio using CSS; they are decorative, never intercept input, and remain still under reduced motion. Their accent is configurable in `theme.sparkle`.

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, normally `http://127.0.0.1:5173`.

```sh
npm run lint           # ESLint, including React hooks
npm run typecheck      # Strict TypeScript
npm test               # Vitest logic and component tests
npm run build          # TypeScript, Vite, and HTML pre-rendering
npm run check          # All four checks above
npm run preview        # Serve the production build
```

Browser tests use a local Chromium installation:

```sh
npx playwright install chromium
npm run test:e2e
```

The Playwright suite starts Vite if needed and covers desktop and mobile navigation, forward/reverse scrolling, mode persistence, reduced motion, modal focus and Escape, missing WebGL, context loss, contact links, and the PDF download. It checks browser errors during the main journey. It does not send email.

## Architecture

```text
src/
  App.tsx                         Mode selection and the shared HTML experience
  components/
    experience/                   Persistent Canvas, camera, room, lighting, surfaces
    objects/                      Modular furniture, equipment, artwork, GLB slots
    ui/                           Chapters, navigation, project dialog, error boundary
  config/
    scenes.ts                     Six scene boundaries and navigation metadata
    camera.ts                     Separate position/target curves and animation values
    environment.ts                Palette, placements, and quality settings
    assets.ts                     Local artwork, résumé, model, video, texture registry
  data/                           Verified biography, education, roles, skills, projects
  hooks/                          One scroll controller and accessible mode selection
  utils/                          Pure scroll calculations and capability decisions
  tests/                          Vitest tests
scripts/                          Pre-rendering, résumé, screenshots, and PDF checks
e2e/                              Playwright journeys
public/                           Local artwork, social card, and downloadable résumé
artifacts/                        Captured screenshots and résumé rendering evidence
```

The six HTML chapters share the same page in both modes. Real section heights are measured with `ResizeObserver`, so longer CV content or larger text does not break navigation. These DOM anchors map to the specified 0%, 15%, 30%, 50%, 65%, 85%, and 100% choreography boundaries. Native anchor navigation works without a scroll hijacker. Subpixel scroll rounding is accounted for at chapter boundaries.

`CameraRig` samples independent centripetal Catmull–Rom curves. Smooth interpolation and frame-rate-independent exponential damping work in both directions. The camera stays in the open foreground aisle, outside furniture bounds. A small pointer offset adds parallax. The final clapperboard and warm light respond to scroll. No camera or progress values are stored in React state per frame; React only updates when the active section or another UI state changes.

The canvas stays mounted while scrolling. It renders on demand, continues while camera damping settles, and pauses completely when the document is hidden. Geometry and materials are shared, floorboards are instanced, static shadows are cached in one constrained map, DPR and shadow quality adapt to load, and mobile removes shadows and hanging fixtures. The Three.js chunks are lazy-loaded separately from the standard HTML view. There is no post-processing or audio.

## Update professional content

- Biography, education, email, and verified social profiles: `src/data/portfolio.ts`.
- Employment: `src/data/experience.ts`. Omit `dates` when unknown. Do not infer missing responsibilities or metrics.
- Skills and tools: `src/data/skills.ts`.
- Main palette and studio placement: `src/config/environment.ts`. Primary HTML color variables are set from this palette. Typography and secondary neutral colors live in `src/styles/global.css`.
- Camera and animation: `src/config/camera.ts`.
- Section boundaries: `src/config/scenes.ts`.

The supplied information is transcribed from the project brief; it is not independently verified employment history. No address, phone number, invented profile URLs, fabricated projects, or invented performance metrics are included.

## Publish a project

Put licensed assets in `public/projects/` and add a `Project` to `src/data/projects.ts`:

```ts
{
  id: 'your-project-slug',
  title: 'Verified project title',
  category: 'Video productions',
  thumbnail: '/projects/your-project/cover.webp',
  thumbnailAlt: 'Describe the actual image',
  description: 'A factual description of the work.',
  role: 'The credited role',
  video: '/projects/your-project/film.mp4', // optional
  images: [{ src: '/projects/your-project/still.webp', alt: 'Describe this still' }],
  externalUrl: 'https://your-verified-project-url.example', // optional
  publicationDate: '2026-10-01', // optional; use the actual date
  status: 'published',
}
```

Use `status: 'draft'` to omit an item from the portfolio. Source files are public application inputs; keep private editorial notes elsewhere. Supported categories are video productions, photography, written works, social media campaigns, creative direction, and event coverage. A card opens a keyboard-accessible dialog. The gallery screen opens the first published project, and additional projects have individual cards. Videos have controls, no autoplay, and `preload="none"`. Only local root-relative or HTTPS asset/project URLs are accepted.

The screening room displays entries marked `published` in `src/data/projects.ts`; entries marked `draft` stay hidden. `npm run dev` with `?preview=1#work` adds clearly labeled illustrative data for testing the modal. The development fixture and this query-string behavior are removed from production builds; they cannot publish a demonstration project. Procedural studio artwork is interface decoration, not a claim about Khayla's work.

## Replace a procedural object

`ModelSlot` keeps an object's existing group transform and camera choreography. The writing desk, production desk, and director's desk already have slots. To replace one:

1. Put an optimized GLB in `public/models/` with its origin at floor center, Y up, measurements in studio units (approximately meters).
2. Add `writingDesk: '/models/writing-desk.glb'` to `assets.models`.
3. Match the existing footprint and height; the writing desk is 3.3 × 1.4 units and 1.55 units high.
4. Recheck all camera positions. Add another `ModelSlot` around any other object when replacing it.

Model instances are cloned safely for repeated/skinned assets. Meshopt-compressed GLBs are supported. For Draco-compressed files, copy the decoder assets from Three.js into `public/decoders/draco/`; the registry already points there. KTX2 textures embedded in GLBs use a renderer-configured loader: place the Basis transcoder in `public/decoders/basis/` before adding a model with KTX2 textures. No decoder files are requested by the current procedural studio. Compression loaders are configured, but no compressed replacement model was supplied for integration testing.

In development, `?camera=1` enables OrbitControls. Drag to inspect a composition, press **P** to print the camera position, and release an orbit to log the target. Copy values into `cameraKeyframes`. Debug mode is stripped from production. Normal scroll choreography is temporarily disabled while debugging.

## Résumé and share image

The download is `public/khayla-jean-ignacio-resume.pdf`. Its two-page layout is generated from the same portfolio data and omits residential and telephone details.

After changing CV content:

```sh
npm run resume
node scripts/verify-pdf.mjs
npm run build
```

The PDF verification script checks the two-page count and required text, then renders every page into `artifacts/resume/` for inspection. `public/resume.html` also supports browser printing. A checked-in PDF allows the normal Vercel build to run without installing Chromium. Regenerate and inspect the PDF whenever the source data changes.

The original SVG share artwork has a PNG counterpart for social crawlers. Regenerate it with `node scripts/social-card.mjs`. Once a public domain is chosen, set the Open Graph image URL to its absolute production URL and add the final canonical URL; no hostname is invented here.

## Accessibility and fallback behavior

- A saved standard-view choice persists locally. Reduced motion always selects standard view, including a preference changed while the site is open.
- Missing WebGL, initialization/asset failures, context loss, and a 30-second initialization timeout preserve the complete HTML portfolio. Content is immediately readable while the studio loads; the timeout never deliberately delays loading.
- The mode button's availability reflects reduced motion and device capability; an unavailable cinematic mode cannot override these preferences.
- Navigation, skip link, contact, résumé, cards, and modal controls are keyboard accessible. The modal traps focus, closes with Escape or a backdrop click, and restores the opener's focus.
- The pre-rendered build includes all essential content, structured Person data, metadata, and locally hosted fonts. Search engines and visitors without JavaScript can read the CV.

## Production deployment

`npm run build` writes a static, pre-rendered site to `dist/`. `vercel.json` sets the build command and output directory. Import this repository into Vercel using Node 24; no environment variables or server are required. The implementation has not been published to a remote host as part of the local build task.

## Visual verification and limits

With Vite running, `npx tsx scripts/capture.ts` captures representative desktop chapters, standard view, the mobile opening, mobile menu, and mobile contact composition into `artifacts/screenshots/`. Browser errors are saved separately.

For production verification, run `npm run preview -- --port 4173`, then `npx tsx scripts/production-smoke.ts`. This checks pre-rendered content without JavaScript, production demo exclusion, hydration, mode-specific bundle loading, Person metadata, desktop and mobile rendering, and a completed PDF download. Test reports and screenshots are excluded from Vite's watcher and Tailwind scans to prevent rebuilds during browser tests.

The visual environment is deliberately procedural. It is ready for bespoke photography and optimized production models, but does not pretend those assets have been supplied. Chromium desktop and mobile emulation are covered; physical iOS/Android devices and Safari/Firefox still need release testing. No 60 FPS claim is made: hardware performance has not been benchmarked across target devices. The lazy Three.js vendor chunk remains larger than Vite's generic 500 kB warning threshold. Contact uses the visitor's email application, with no form backend or sending service.

