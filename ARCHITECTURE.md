# Portfolio Website: Architecture

A personal portfolio built with Next.js 14 and exported as a fully static site. It has one
page with sections (hero, about, projects with demo videos, experience, contact) and an
interactive 3D globe.

```
Next.js 14 (App Router, output: 'export') · React 18 · TypeScript · Tailwind CSS
Framer Motion · Three.js + React Three Fiber + Drei · Lucide icons
```

---

## 1. Build and delivery

```mermaid
flowchart LR
    SRC["app/ + components/<br/>TypeScript, Tailwind"] --> BUILD["next build<br/>output: 'export'"]
    BUILD --> OUT[("out/<br/>HTML, JS chunks, CSS,<br/>images, videos")]
    OUT --> CDN["static host / CDN<br/>(Vercel, Netlify or GitHub Pages)"]
    CDN --> B["Browser<br/>hydrates React,<br/>starts WebGL globe"]
```

- **Static export** (`next.config.js`: `output: 'export'`). `next build` renders the page to
  HTML at build time and writes plain files to `out/`. There is no Node server at run time,
  so any static host or CDN can serve it, and nothing can fail on a server.
- `images: { unoptimized: true }` is required for a static export, because the Next.js image
  optimiser needs a server. Images are served as they are from `public/`.
- `public/.nojekyll` lets GitHub Pages serve the `_next/` folder (Jekyll ignores folders that
  start with an underscore).

---

## 2. Page composition

```
app/
  layout.tsx           <html>, fonts, metadata (title, description, Open Graph)
  page.tsx             Navbar, Hero, About, Projects, Experience, Contact, Footer
  globals.css          Tailwind layers and custom styles
components/
  Navbar.tsx, Footer.tsx
  Globe3D.tsx          React Three Fiber canvas: sphere, rotation in useFrame, OrbitControls
  PlaceholderImage.tsx
  sections/            Hero, About, Projects, Experience, Contact
  ui/                  Button, Card, Section (shared building blocks)
```

- **Sections as components** with shared `ui/` primitives (`Section` sets the spacing and the
  anchor `id`). The navbar links to the anchors (`#home`, ...).
- **Content lives in the components** as typed arrays (projects, experience, skills). Adding a
  project is one object in `Projects.tsx`.
- **Animations**: Framer Motion `whileInView` reveals sections as they scroll into view.
  `react-type-animation` cycles the hero titles.
- **3D globe** (`Globe3D.tsx`): a React Three Fiber `<Canvas>` with a Drei `Sphere`, rotated
  every frame in `useFrame`, and `OrbitControls` for drag. R3F keeps Three.js objects inside
  React's component tree, so the scene is declared like the rest of the UI.
- **Project demos**: `<video autoPlay muted loop playsInline>`. Muted autoplay is allowed by
  every browser, and `playsInline` keeps iOS from opening full screen. Autoplay starts the
  download at once, so the video size sets the page weight (see next steps).
- **Contact**: the form builds a `mailto:` link, so there is no backend and no stored data.
- **SEO**: the `metadata` export in `layout.tsx` sets the title, description and Open Graph
  tags, and the static HTML is fully crawlable.

---

## 3. Design decisions and trade-offs

| Decision | Alternative | Why | Cost |
|---|---|---|---|
| Static export | SSR on Vercel | free hosting anywhere, fast from a CDN, no server | no API routes, no image optimisation |
| Content in components | headless CMS or MDX | type-checked, no extra service | content edits need a commit |
| R3F for the globe | plain Three.js | declarative scene in React | adds Three.js to the bundle |
| `mailto:` contact | form backend | no backend, no spam handling | depends on the visitor's mail client |
| Tailwind | CSS modules | fast iteration, consistent spacing | long class lists |

---

## 4. Next steps

- **Smaller media.** The demo videos are committed to the repository (one is ~76 MB) and
  exist twice (`Videos/` and `public/videos/`). Re-encode them (H.264 or AV1, 720p, about
  2-5 MB), add a `poster` image, play them only when visible (IntersectionObserver), keep one
  copy, or host them on a video CDN.
- **Load the globe lazily.** `next/dynamic` with `ssr: false` for `Globe3D` would move Three.js
  out of the first bundle and render the 3D scene only on the client.
- **Server components.** `page.tsx` is a client component as a whole. Making the sections
  server components and keeping only the interactive parts as client islands would reduce the
  JavaScript sent to the browser.
- **Respect reduced motion** (`prefers-reduced-motion`) in Framer Motion and the globe.
- **Contact form service** (Formspree, or a Cloudflare Worker that sends mail) instead of
  `mailto:`.
- **Lighthouse budget in CI**: performance, accessibility and SEO checks on every push.
