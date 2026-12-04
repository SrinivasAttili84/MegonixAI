# Architecture

This document explains how the code is organised, which layer may depend on which, and where new code belongs.

## Guiding principles

1. **Each folder answers one question.** Looking at a folder name should tell you what lives in it.
2. **Dependencies point downward.** Pages compose features and components; features use hooks and services; services and utils never import React components.
3. **Content and configuration are data, not code.** Copy, links, brand details and API URLs live in `constants/`, `config/` and feature `data/` files, so they can change without touching components.
4. **Components are presentational where possible.** Stateful logic is moved into hooks; services handle I/O.
5. **Public APIs are barrel-exported.** Each folder has an `index.js` so imports look like `@/components/ui/index.js`.

## Layers

```
┌───────────────────────────────────────────────────────────┐
│ main.jsx          mounts React, BrowserRouter, global CSS   │
├───────────────────────────────────────────────────────────┤
│ app/              App + AppRoutes (route table, providers)  │
├───────────────────────────────────────────────────────────┤
│ pages/            one component per route; composes parts   │
├───────────────────────────────────────────────────────────┤
│ components/layout  components/ui  features/*/components     │
│                    presentational UI                        │
├───────────────────────────────────────────────────────────┤
│ hooks/            stateful logic reused across components   │
├───────────────────────────────────────────────────────────┤
│ services/         data access (HTTP + mock fallbacks)       │
├───────────────────────────────────────────────────────────┤
│ constants/ config/ utils/   pure data and functions         │
└───────────────────────────────────────────────────────────┘
```

Allowed imports (read as "may import from"):

| From                              | May import                                                                          |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| `main.jsx`, `app/`                | `pages`, `components/layout`, `styles`, `config`                                    |
| `pages/`                          | `features`, `components`, `hooks`, `services`, `constants`                          |
| `features/`                       | `components/ui`, `hooks`, `services`, `constants`, `utils`, `config`                |
| `components/`                     | `constants`, `utils`, `config`, `hooks` (layout only), other `components`           |
| `hooks/`                          | `services`, `constants`, `utils`, `config`                                          |
| `services/`                       | `config`, `utils` and other `services`. Also reads mock data from `features/*/data` |
| `constants/`, `config/`, `utils/` | Nothing from the app, except `utils/logger` which reads `config/env`                |

Avoid: `services` importing components, `utils` importing React, and `components/ui` importing from `features`.

## Folder reference

| Folder               | Purpose                                                           | Example                                        |
| -------------------- | ----------------------------------------------------------------- | ---------------------------------------------- |
| `app/`               | Root component, route table                                       | `AppRoutes.jsx`                                |
| `assets/`            | Images, icons, fonts (imported in code)                           | `assets/images/hero.webp`                      |
| `components/ui/`     | Generic, reusable building blocks with no business logic          | `Button`, `Container`, `SectionHeader`, `Logo` |
| `components/layout/` | Page chrome shared by all pages                                   | `Navbar`, `Footer`, `Layout`                   |
| `config/`            | Environment variables and site-wide settings                      | `env.js`, `site.js`                            |
| `constants/`         | Fixed values: routes, navigation, messages                        | `ROUTES`, `NAV_ITEMS`, `MESSAGES`              |
| `features/<name>/`   | A business area with its own components, data and logic           | `features/home`, `features/newsletter`         |
| `hooks/`             | Reusable React hooks                                              | `useAsync`, `useNewsletter`                    |
| `pages/`             | Route-level components                                            | `HomePage`, `NotFoundPage`                     |
| `services/`          | Functions that talk to the backend or return mock data            | `getHomeContent()`, `subscribeToNewsletter()`  |
| `styles/`            | CSS split by concern (tokens, base, components, layout, sections) | `tokens.css`                                   |
| `test/`              | Test setup and shared helpers                                     | `renderWithRouter.jsx`                         |
| `utils/`             | Pure functions with no side effects                               | `cx()`, `isValidEmail()`                       |

## Where does new code go?

| I want to...                                  | Put it in                                                                                           |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Add a new page                                | `pages/` + one line in `app/AppRoutes.jsx` + path in `constants/routes.js`                          |
| Add a section to the home page                | `features/home/components/` + content in `features/home/data/` + compose it in `pages/HomePage.jsx` |
| Add a reusable button, card or input          | `components/ui/`                                                                                    |
| Add a new menu item                           | `constants/navigation.js`                                                                           |
| Change a route path                           | `constants/routes.js` (only place)                                                                  |
| Change company phone, email or socials        | `config/site.js`                                                                                    |
| Add a new API call                            | `services/<name>.service.js`, export it from `services/index.js`                                    |
| Add stateful logic used by several components | `hooks/`                                                                                            |
| Add a formatter or validator                  | `utils/` (with a `*.test.js` file)                                                                  |
| Add a new feature area (e.g. a blog)          | `features/blog/` with `components/`, `data/`, and an `index.js`                                     |
| Add a new environment variable                | `.env.example`, `src/config/env.js`, README table                                                   |
| Add a colour or spacing value                 | `styles/tokens.css`                                                                                 |

## Data flow

```
pages/HomePage.jsx
   └─ useAsync(getHomeContent)          hooks/useAsync.js
        └─ getHomeContent()             services/content.service.js
             ├─ (no backend)  HOME_CONTENT   features/home/data/homeContent.js
             └─ (backend set) GET /cms/home  via services/http.js
   └─ passes content slices to feature components as props
```

Forms follow the same pattern: the component renders markup and calls a hook, the hook validates with `utils/validators.js` and calls a service.

## Environments

| Mode        | How it runs                          | Data source                                        |
| ----------- | ------------------------------------ | -------------------------------------------------- |
| Development | `npm run dev`                        | Mock data unless `VITE_API_BASE_URL` is set        |
| Test        | `npm test` (jsdom)                   | Services are mocked in tests                       |
| Production  | `npm run build` then any static host | Built with the env variables present at build time |

## Styling approach

- All colours, radii, spacing and fonts are CSS custom properties in `styles/tokens.css`.
- Class names follow BEM-style naming: `block__element--modifier` (e.g. `audience__card--dark`).
- Style files are split by concern and imported in order from `styles/index.css`.
- Respect `prefers-reduced-motion` (handled globally in `index.css`).

## Testing approach

- Pure functions in `utils/` get unit tests next to the file.
- Components get tests that check behaviour through the accessible role or text (Testing Library), not implementation details.
- Services are mocked at the module boundary with `vi.mock`.
- Route-level tests live in `app/App.test.jsx`.

## Future work

- Replace mock services with the real API client, and add error boundaries for route-level failures.
- Add code-splitting per route with `React.lazy` once the page count grows.
- Add an accessibility audit (axe) to CI.
