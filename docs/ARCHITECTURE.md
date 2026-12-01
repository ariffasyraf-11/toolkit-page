# Architecture
Astro 6 static output; React 19 islands; strict TypeScript; Tailwind 4 via Vite. No SSR adapter, backend, database, authentication or storage bindings. Astro renders pages and React handles local interactions. Keep tool computation in src/lib and metadata in src/data/tools.ts. Add utility-specific dependencies only when needed. Never transmit user input or file contents by default. Node is build-time only.

See [external dependencies and APIs](EXTERNAL-DEPENDENCIES.md) for the current integration inventory and local processing boundaries.
