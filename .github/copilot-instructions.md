<!-- Copilot instructions for the `admin-dashboard` repo -->
# Copilot / AI Agent Instructions — admin-dashboard

Purpose: help an AI code agent become productive quickly in this Vite + React + MUI project.

- Quick commands:
  - Start dev server: `npm run dev` (uses Vite).
  - Build production: `npm run build`.
  - Lint code: `npm run lint` (see `eslint.config.js`).

- Entry points & architecture:
  - App entry: `index.html` -> `/src/main.jsx` (mounts React tree).
  - Main UI: `src/App.jsx` (MUI-based drawer layout; primary component to change UI).
  - Styling: global CSS in `src/index.css` (Roboto font import) and MUI `sx`/`styled` usage in `src/App.jsx`.
  - Build config: `vite.config.js` with `@vitejs/plugin-react`.

- Project patterns & conventions (observable):
  - Frameworks: Vite (dev/build), React 19, MUI v7, Emotion for styling, react-router-dom v7.
  - Prefer functional components + hooks. Example: `src/App.jsx` uses `useTheme` and `useState`.
  - UI composition uses MUI `styled()` and `sx` props rather than separate CSS modules.
  - ESLint is configured via `eslint.config.js`; rule override: unused-vars allow pattern `^[A-Z_]`.

- Integration & dependencies:
  - No backend code in repo. External deps: `@mui/*`, `@emotion/*`, `react-router-dom` listed in `package.json`.
  - Dev server HMR is provided by Vite; default port is Vite's (usually 5173) unless overridden.

- Developer workflows / debugging tips:
  - Run `npm run dev` and open the app at the dev URL printed by Vite for fast feedback.
  - Use `npm run lint` after changes to catch JS/JSX lint issues; ESLint rules are in `eslint.config.js`.
  - For production testing, use `npm run build` then `npm run preview`.

- Files to inspect first when making changes:
  - `src/App.jsx` — primary layout, MUI Drawer and AppBar implementation.
  - `src/main.jsx` — router and mount; confirm router imports and `createRoot` usage.
  - `index.html` — script entry to `src/main.jsx`.
  - `vite.config.js` and `package.json` — build/dev scripts and plugins.

- Project-specific gotchas (discovered):
  - `src/main.jsx` currently shows mixed/incorrect usage: it imports `createRoot` but uses `ReactDOM.createRoot` and references `BrowserRouter` without importing it correctly. Validate and fix router/entry patterns before modifying routing.
  - There are no automated tests in repo; verification is visual via the dev server.

- How Copilot/AI should behave here:
  - Make minimal, targeted edits with awareness of MUI patterns in `src/App.jsx` (use `styled`/`sx`).
  - When touching routing, update `src/main.jsx` consistently: use `createRoot` from `react-dom/client`, wrap `<App />` with `<BrowserRouter>` imported from `react-router-dom` or use the router created via `createBrowserRouter` — do not mix both patterns.
  - Run lint locally (`npm run lint`) after changes and surface lint fixes in the same PR.

- Example fixes & references:
  - Entry fix pattern: use `import { createRoot } from 'react-dom/client'` then
    `createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)` (see `index.html` and `src/main.jsx`).
  - UI changes: adjust drawer behavior inside `src/App.jsx` using the existing `open` state and `sx` arrays — follow the existing `variants`/`styled` pattern.

If any of the above is unclear or you want the file to include additional examples (e.g., exact code snippets for the `main.jsx` router fix), tell me which sections to expand and I'll iterate.
