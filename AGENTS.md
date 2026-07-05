# Clover & Cord Project Notes

## Project Overview

Clover & Cord is a single-page dating website for a private matchmaking studio. The site presents the brand, explains the matching process, highlights sample match stories, introduces membership tiers, and includes a polished intake form section.

## Key Technologies

- TanStack Start with file-based routing in `src/routes`
- React 19 for UI composition
- Tailwind CSS 4 plus custom CSS in `src/styles.css`
- Lucide React for interface icons
- Netlify deployment through `netlify.toml` and the Netlify TanStack Start Vite plugin

## Key Directories

- `src/routes/__root.tsx` defines the HTML shell and SEO metadata.
- `src/routes/index.tsx` contains the complete landing page content and section structure.
- `src/styles.css` contains the visual system, responsive layouts, typography, and component styling.
- `public/` stores static public assets supplied by the scaffold.

## Coding Conventions

- Keep route components in `src/routes` and use TanStack Router's `createFileRoute`.
- Prefer concise data arrays near the route when content is page-specific.
- Use `lucide-react` icons for controls and supporting visual markers.
- Keep global visual tokens in CSS custom properties inside `src/styles.css`.
- Use responsive CSS grid and stable dimensions for hero media, cards, and form controls.

## Non-Obvious Decisions

The site is intentionally implemented as a marketing-style landing page rather than a full dating application. The request did not require accounts, profiles, matching logic, or persistent lead storage, so no database or authentication layer was added.

The intake form is presentational in this version. If submissions need to be collected on Netlify, wire it to Netlify Forms or a Netlify Function in a future change and run the required Netlify Forms activation script.
