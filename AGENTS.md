# AGENTS.md

## Project type

Vanilla HTML/CSS/JS browser startpage (new-tab page). No build system, no bundler, no transpiler. Served as static files. Deploys to Vercel with serverless functions in `/api/`.

## Architecture

- `index.html` loads scripts via `<script>` tags in a strict order. **Do not reorder or async-load** without understanding the dependency chain.
- `src/common/palette.js` -> `utils.js` -> `storage.js` -> `actions.js` -> `config.js` -> `strftime.js` -> `component.js` -> `userconfig.js` -> components -> `module.js` (last, registers custom elements).
- `userconfig.js` defines the global `CONFIG` object (extends `Config` class). Must come after `config.js` but before any component script.
- `module.js` must be loaded last -- it calls `customElements.define()` for all components.
- Components extend `Component` (Web Component base class with Shadow DOM). Each component has `style()`, `template()`, `imports()`, and uses `this.refs` + `this.shadow` for DOM access.

## Key conventions

- **No comments in code** unless the user explicitly asks.
- **Palette colors** are accessed via `CONFIG.palette.<color>` (e.g. `CONFIG.palette.green`, `CONFIG.palette.surface0`).
- **Tabler Icons** are self-hosted in `src/fonts/` and `src/css/tabler-icons.min.css`. Use `icon` property names from Tabler (e.g. `brand-github`, `search`).
- **Material Icons** are loaded from Google CDN. Used in weather and statusbar components.
- **Font**: JetBrains Mono (variable, weights 100-800) is self-hosted in `src/fonts/` and declared in `src/css/fonts.css`. `Component.loadStyles()` injects a forced `font-family` rule into every shadow root, because global CSS does not pierce shadow DOM. Always write `"JetBrains Mono", monospace`, never `JetBrainsMono Nerd Font`. Icon classes (`.ti`, `.material-icons`) are excluded from the forced rule.

## Serverless functions (Vercel)

- `/api/chat.js` -- proxies POST requests to Cloud API (Supabase Edge Functions). Requires env vars `CLOUD_API_BASE` and `CLOUD_API_KEY` on Vercel.
- `/api/weather.js` -- proxies GET requests to Open-Meteo API (free, no key needed). Expects `lat`, `lon`, `unit` query params.
- Vercel env vars must be set in Dashboard > Settings > Environment Variables. Never commit API keys.

## Deployment

```bash
git add . && git commit -m "message"
git push
vercel --prod
```

## Common pitfalls

- The AI chat UI lives inside `statusbar.component.js` (shadow DOM). Look there for chat modal, message rendering, or keyboard shortcut changes.
- Keyboard shortcuts: `T` = spotlight search, `Y` = AI chat, `1-6` = switch tabs, `H/L` or arrow keys = navigate tabs.
- `CONFIG.overrideStorage: true` in `userconfig.js` means localStorage is ignored and userconfig values always win. Changing this to `false` allows runtime edits to persist via localStorage.
- Weather component expects `{ temperature, condition }` from the API. Condition must map to one of: `clear`, `clouds`, `mist`, `haze`, `smoke`, `drizzle`, `snow`, `rain`, `thunderstorm`.
