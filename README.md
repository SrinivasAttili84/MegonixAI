# Megonix AI – Website

Public marketing website for **Megonix AI**: services, training programmes, careers and contact.
Built with **React 18**, **Vite**, **React Router** and plain CSS with design tokens.

[![CI](https://github.com/OWNER/REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/OWNER/REPO/actions/workflows/ci.yml)

---

## Quick start

Requirements: **Node.js 18.18+** (Node 20 LTS recommended, see `.nvmrc`).

```bash
npm install          # install dependencies
cp .env.example .env.local   # optional: configure environment
npm run dev          # start dev server at http://localhost:5173
```

## Scripts

| Command                           | What it does                                                 |
| --------------------------------- | ------------------------------------------------------------ |
| `npm run dev`                     | Start the dev server with hot reload                         |
| `npm run build`                   | Create an optimised production build in `dist/`              |
| `npm run preview`                 | Serve the production build locally at http://localhost:4173  |
| `npm run lint`                    | Run ESLint (fails on any warning)                            |
| `npm run format` / `format:check` | Format with Prettier / verify formatting                     |
| `npm test`                        | Run unit and component tests once (Vitest + Testing Library) |
| `npm run test:watch`              | Run tests in watch mode                                      |
| `npm run check`                   | Lint + test + build (what CI runs)                           |

## Configuration

All configuration is read from environment variables in `src/config/env.js`. See [`.env.example`](.env.example).

| Variable            | Purpose                                             | Default                 |
| ------------------- | --------------------------------------------------- | ----------------------- |
| `VITE_API_BASE_URL` | Backend API base URL. Empty = use bundled mock data | empty                   |
| `VITE_SITE_URL`     | Public site URL for canonical links                 | `http://localhost:5173` |
| `VITE_ENABLE_DEBUG` | Show debug logs in the console                      | `false`                 |

Only variables prefixed with `VITE_` reach the browser. **Never put secrets in `VITE_` variables.**

## Project structure

```
megonix-web/
├── public/                  Static files served as-is (favicon, robots.txt)
├── src/
│   ├── app/                 Application shell: root component and route table
│   ├── assets/              Images, icons and fonts imported by components
│   ├── components/          Shared components
│   │   ├── layout/          Navbar, Footer, Layout (used on every page)
│   │   └── ui/              Generic building blocks: Button, Container, Logo ...
│   ├── config/              Environment access and brand/site settings
│   ├── constants/           Routes, navigation menus and user-facing messages
│   ├── features/            Feature modules (self-contained, see below)
│   │   ├── home/            Home page sections and their content
│   │   └── newsletter/      Newsletter signup form
│   ├── hooks/               Reusable React hooks (useAsync, useToggle ...)
│   ├── pages/               One component per route
│   ├── services/            Data access layer (API calls and mock data)
│   ├── styles/              Design tokens, base styles, components, layout, sections
│   ├── test/                Test setup and helpers
│   ├── utils/               Pure helper functions (no React)
│   ├── app/App.jsx          Root component
│   └── main.jsx             Entry point: mounts React and the router
├── docs/                    Architecture and contribution notes
├── .github/workflows/       CI pipeline
├── eslint.config.js         Lint rules
├── .prettierrc.json         Formatting rules
├── vite.config.js           Build, dev server and test configuration
└── .env.example             Documented environment variables
```

The layering rules, dependency direction and "where do I put this?" guide are in
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## How to add a new page

1. Add a path to `ROUTES` in `src/constants/routes.js`.
2. Create the page in `src/pages/` (or reuse `PlaceholderPage` while designing).
3. Add one `<Route>` in `src/app/AppRoutes.jsx`.
4. Add a menu entry in `src/constants/navigation.js` if it should appear in the navigation.

## Deployment

The site is a static single-page app. `npm run build` outputs plain files in `dist/`, which can be hosted on any static host (GitHub Pages, Netlify, Vercel, S3 + CloudFront).

Single-page apps need the host to serve `index.html` for unknown paths so that deep links such as `/careers` work after a refresh. Netlify, Vercel and Cloudflare Pages do this automatically. GitHub Pages needs a `404.html` copy of `index.html`.

Set `VITE_API_BASE_URL` and `VITE_SITE_URL` as build-time environment variables in the hosting dashboard.

## Quality gates

- **Lint:** ESLint 9 flat config with React Hooks and React Refresh rules. Warnings fail the build.
- **Format:** Prettier, enforced in CI.
- **Tests:** Vitest with jsdom and Testing Library. Tests sit next to the code they cover (`*.test.js(x)`).
- **Build:** the production build must succeed in CI.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Proprietary. © Megonix AI. All rights reserved.
