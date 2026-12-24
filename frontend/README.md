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
- If the app and test configs ever diverge, the test config can be split into a separate `vitest.config.ts`.



## Deployment

The frontend is served at https://rmmbr.marksosa.dev as Cloudflare Workers static assets. Cloudflare builds and deploys from the `main` branch on every push. See [ADR-011](../docs/adr/) for why this setup was chosen.

### Build settings

Configured in the Cloudflare dashboard:

- Production branch: `main`
- Root directory: `frontend`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

The build uses Node 26.13.1, the same version as `.nvmrc`. [`wrangler.jsonc`](wrangler.jsonc) holds the rest: the deployment name, the compatibility date, `./dist` as the folder of built files to serve, and `workers.dev` and preview URLs turned off, so the custom domain is the only address.


### Why this configuration

- **Workers static assets, not Pages.** Cloudflare recommends it for new projects. See ADR-011.
- **Wrangler is not a dependency.** Cloudflare's build fetches it when needed, so it stays out of `package.json` and the lockfile.
- **The custom domain is attached in the dashboard.** Keeping it out of `wrangler.jsonc` means the config does not own a DNS record.

### Trade-offs

- Cloudflare's build runs separately from GitHub Actions CI. A green CI run does not guarantee a successful deploy, and the reverse.
- The Wrangler version is not pinned, so each build uses the current release.If a build breaks after a Wrangler update, pinning it as a dev dependency is the fix.
- There is no single-page-app fallback yet. Direct visits to a client-side route would return a 404 once routing is added, so the fallback setting has to be added then.





