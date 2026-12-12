# Ramana Reddy MV — Portfolio

A responsive, dark, minimal portfolio built with React, TypeScript, Vite, and Tailwind CSS v4. Portfolio content is maintained in typed files under `src/config/`.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Build and preview

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. `npm run preview` builds the site and serves it locally with Wrangler. The `public/resume.pdf` file is copied to `dist/resume.pdf` and served from the Resume download link.

## Update portfolio content

- `src/config/profile.ts`: name, contact details, summary, and education.
- `src/config/experience.ts`: roles and verified experience highlights.
- `src/config/projects.ts`: project details, technical highlights, and repository link.
- `src/config/skills.ts`: skills grouped by area.
- Replace `public/resume.pdf` with the current resume PDF when updating the source resume.

No profile data is loaded from environment variables. `.env` is ignored by Git and should only be used for build configuration if it becomes necessary.

## Deploy to Cloudflare Workers with Workers Builds

The `wrangler.jsonc` configuration deploys the existing Vite `dist/` output as static Worker assets and enables SPA fallback for client-side routes.

1. Push the project to a GitHub repository and connect it in the Cloudflare dashboard under **Workers & Pages** → **Create** → **Workers Builds**.
2. Set the build command to `npm run build`.
3. Set the deploy command to `npx wrangler deploy`.
4. Save and deploy. Wrangler is installed from the project’s development dependencies during the build.

To deploy manually from a local checkout, authenticate with `npx wrangler login`, then run:

```bash
npm run deploy
```

For a local production preview using Wrangler:

```bash
npm run preview
```

The project is a static site and needs no server-side environment variables or backend. Do not commit `.env` files or local Wrangler secrets.
