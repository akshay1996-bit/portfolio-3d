# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build locally
```

## Architecture

This is a single-page 3D portfolio built with **React + Vite**. All portfolio content is driven entirely by `public/data.json` — editing that file is all that's needed to update personal info, skills, projects, and experience.

### Key data flow
`public/data.json` → fetched by `src/hooks/usePortfolioData.js` → passed as `data` prop down through `App.jsx` → each section component destructures the part it needs.

### 3D layer
- `Background3D.jsx` — fixed `<Canvas>` behind all content. Contains a particle nebula (`BufferGeometry` + `Points`) and five slowly rotating wireframe geometries. Mouse position drives a subtle parallax rotation via `useMousePosition` hook.
- `HeroSphere.jsx` — inline `<Canvas>` in the Hero section. A `MeshDistortMaterial` blob with wireframe overlay, orbit rings, and `Sparkles` from `@react-three/drei`.
- Both canvases are loaded via `React.lazy` + `Suspense` to keep the initial bundle small.

### Section structure
Each section is a self-contained component in `src/components/`:

| Component | Purpose |
|---|---|
| `Hero.jsx` | Full-viewport intro with typewriter tagline + 3D sphere |
| `About.jsx` | Bio, avatar, stat cards |
| `Skills.jsx` | Categorised skill bars with 3D CSS tilt on hover |
| `Projects.jsx` | Card grid with hover 3D tilt + overlay links; toggle featured/all |
| `Experience.jsx` | Alternating timeline + education |
| `Contact.jsx` | Mailto-based form + social links |

### Styling
- **Tailwind** for utility classes; custom design tokens in `tailwind.config.js` and CSS custom properties in `src/index.css`.
- Reusable classes (`glass`, `glass-hover`, `btn-primary`, `btn-outline`, `gradient-text`, `skill-bar`) are defined in `index.css` — add new global styles there rather than in component files.
- Animations: `framer-motion` for enter/reveal animations; Three.js `useFrame` for 3D animation loops.

### Updating content
Edit **`public/data.json`** only. The schema has:
- `personal` — name, title, taglines (typewriter array), bio, social links, stats
- `skills[]` — category, icon, items with `level` (0–100)
- `projects[]` — set `featured: true` to show in default view; others appear after "Show All"
- `experience[]` — rendered as alternating timeline
- `education[]` — rendered below experience

### Adding a new section
1. Create `src/components/NewSection.jsx`
2. Import and add it in `App.jsx` inside `<main>`
3. Add a nav entry in the `NAV_ITEMS` array in `Navbar.jsx`
4. Add a top-level key to `public/data.json` for its data
