# RMMBR-ME Frontend

React + TypeScript frontend for RMMBR-ME, built with Vite. See the [root README](../README.md) for the project overview and development setup, and [`docs/adr`](../docs/adr) for design decisions.

## Run locally

Requires Node 26.13.1 (pinned in [`.nvmrc`](.nvmrc)) and npm. From this folder:

- Install dependencies: `npm install`
- Run the dev server: `npm run dev`. It serves at `http://localhost:5173/`.
- Run the tests once: `npm test`
- Lint: `npm run lint`
- Type-check and build for production: `npm run build`
- Serve the production build locally: `npm run preview`

### Node version

The Node version is pinned exactly so local development and CI run the same build. The trade-off is that `.nvmrc` has to be bumped by hand when Node releases a patch.

## Testing

Tests use Vitest with jsdom as the browser-like environment. React Testing Library renders components and queries them the way a user sees them, and jest-dom adds DOM matchers such as `toBeInTheDocument`.

- Tests and the setup file live in `src/tests/`.
- `src/tests/setupTests.ts` runs before every test file. It registers the jest-dom matchers and unmounts rendered components after each test.
- Vitest does not type-check or lint. `npm run build` covers types and `npm run lint` covers lint rules.

### Why this configuration

- **Test config lives in `vite.config.ts`.** Vitest reuses the Vite config, so tests compile with the same plugins as the app and there is one config file to maintain.
- **Globals are off.** Test files import `describe`, `it` and `expect` from `vitest`, so every name is traceable to an import. React Testing Library only registers its automatic cleanup when it finds global test functions, so `setupTests.ts` calls `cleanup()` itself.

### Trade-offs

- Each test file needs a few import lines that a globals-on setup would not.
- Examples written for Jest often omit those imports, so they need adjusting when copied.
