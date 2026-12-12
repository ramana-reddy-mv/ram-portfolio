# Ramana Reddy MV — Portfolio

A responsive, dark, minimal portfolio built with React, TypeScript, Vite, and Tailwind CSS v4. Portfolio content is maintained in typed files under `src/config/`.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. The `public/resume.pdf` file is copied to `dist/resume.pdf` and served from the Resume download link.

## Update portfolio content

- `src/config/profile.ts`: name, contact details, summary, and education.
- `src/config/experience.ts`: roles and verified experience highlights.
- `src/config/projects.ts`: project details, technical highlights, and repository link.
- `src/config/skills.ts`: skills grouped by area.
- Replace `public/resume.pdf` with the current resume PDF when updating the source resume.

No profile data is loaded from environment variables. `.env` is ignored by Git and should only be used for build configuration if it becomes necessary.

## Free Cloudflare Pages deployment

1. Push this project to a GitHub repository.
2. In the Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, then select the repository.
3. Use these build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Save and deploy. Cloudflare provides a `*.pages.dev` URL and deploys future pushes automatically.

The project is a static site and needs no server-side environment variables or backend.
