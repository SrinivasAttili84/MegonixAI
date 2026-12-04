# Contributing

Thanks for helping build the Megonix AI website. Please read this page and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before opening a pull request.

## Getting set up

```bash
npm install
npm run dev
```

## Branching and commits

- Branch from `main`: `feature/<short-name>`, `fix/<short-name>`, `chore/<short-name>`.
- Write commits in the imperative mood, for example `Add careers page layout`.
- Keep pull requests small and focused on one concern.

## Before you push

Run the full check locally. It is the same as CI:

```bash
npm run check        # lint + test + build
npm run format       # auto-fix formatting
```

## Code standards

- **Components:** one component per file, named in PascalCase, default export.
- **Hooks:** start with `use`, live in `src/hooks/`.
- **Imports:** use the `@/` alias and import from the folder's `index.js` where one exists.
- **No hard-coded copy or URLs in components.** Put them in `constants/`, `config/` or a feature's `data/` folder.
- **No hard-coded route strings.** Use `ROUTES` from `constants/routes.js`.
- **Styles:** use design tokens from `styles/tokens.css`. Do not add raw hex colours to components.
- **Accessibility:** interactive elements need an accessible name, images need `alt` text (or `aria-hidden` if decorative), and every feature must work with a keyboard.
- **Comments:** explain _why_, not _what_. Add a short comment to any module whose purpose is not obvious from its name.
- **Secrets:** never commit `.env`, `.env.local` or API keys.

## Tests

- Add or update tests for every bug fix and new utility.
- Test behaviour through roles and visible text.
- Keep tests next to the code they cover, named `<name>.test.js(x)`.

## Pull request checklist

- [ ] `npm run check` passes locally
- [ ] New or changed behaviour has tests
- [ ] Responsive layout checked at mobile (≤520px), tablet (≤1024px) and desktop widths
- [ ] Keyboard navigation and focus states checked
- [ ] Documentation updated if structure, scripts or environment variables changed
- [ ] No secrets or personal data in the diff
