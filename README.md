# Justavora Storefront

Customer-facing shop for the Justavora e-commerce platform.

Related repos: [justavora-api](https://github.com/Furqan91/justavora-api) · [justavora-admin](https://github.com/Furqan91/justavora-admin)

**Stack:** React 19 · Vite 8 · TypeScript · React Router 7 · TanStack Query

## Feature-based architecture

```
src/
├── app/            App shell: providers, router, layouts
├── features/       One folder per business feature
│   └── <feature>/
│       ├── api/          TanStack Query hooks + API calls for this feature
│       ├── components/   Components used only by this feature
│       ├── pages/        Route-level components
│       └── index.ts      Public API: the only file other code may import from
└── shared/         Feature-agnostic code: http client, types, UI primitives, utils
```

Rules:
- A feature imports other features only through their `index.ts` (`@/features/<name>`), never their internals.
- `shared/` never imports from `features/`.
- Use the `@/` alias for `src/`.

Current features: `catalog` (product list, product detail), `cart` (kept in localStorage).

## Getting started

Prerequisites: Node.js 22.12+ (or 20.19+), and [justavora-api](https://github.com/Furqan91/justavora-api) running on `http://localhost:5276`.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
npm run lint
```

In development, Vite proxies `/api` to `http://localhost:5276`, so no env vars are needed.
For production builds, set `VITE_API_URL` to the API origin (see `.env.example`).
