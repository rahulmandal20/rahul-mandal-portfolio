# Portfolio

A React app built with Vite, Tailwind CSS v4, Lucide React, and Framer Motion.

## Development

```sh
npm install
npm run dev
```

`npm run build` creates the production build in `dist/`.

## Vercel deployment

Import the GitHub repository into Vercel and use these project settings:

- Framework preset: Vite
- Root directory: `.`
- Build command: `npm run build`
- Output directory: `dist`

No `vercel.json` is needed for the current site: its navigation uses in-page
anchors and it does not define client-side URL routes. There are no environment
variables required by the current application.

## Project structure

- `src/components/` — reusable UI components
- `src/sections/` — page sections
- `src/assets/` — local assets
- `src/data/` — content and configuration data
