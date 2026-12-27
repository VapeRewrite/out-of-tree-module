# Vape Rewrite out-of-tree game module template

> [!WARNING]
> If you're using this on GitHub,
> you should rename `.forgejo` to `.github` (or move `.forgejo/workflows` to `.github/workflows`).
> Otherwise, CI will not run.

A minimal standalone Vape Rewrite game module. It uses the published
`@vape-rewrite/core`, `@vape-rewrite/ui`, and `@vape-rewrite/ui-api` packages
from npm, so it does not need to live in the main Vape Rewrite repository.

The example module is a port of the `Fly` module from the vibeblox game module.

## Setup

1. Rename the package and set your game's `@match` URLs in `src/meta.js`.
2. Rename `src/meta.js` metadata as needed (the core metadata fills in the
   script name, version, author, and game name).
3. Install dependencies and build:

```sh
bun install
bun run build
```

The userscript is written to `dist/<game>/<game>.user.js`. Use `bun run dev`
to build and watch in development mode.

## Structure

- `src/index.ts` — userscript entrypoint: registers the module manager and bus,
  initializes the UI, and starts the game hooks.
- `src/ModuleManager.ts` — registers the module classes with
  `createModManager` from `@vape-rewrite/core`.
- `src/features/modules/impl/` — your modules. A module extends `Mod` from
  `@vape-rewrite/core`, declares a `name` and `category`, and subscribes to
  events on the shared `Bus`.
- `src/Bus.ts` / `src/events.ts` — game-specific event bus and event types.
- `src/hooks/` — game hooks that emit events and track game state.
- `src/utils/refs/` — references to game objects (game handle, Three.js
  objects, etc.).

## Changing the game name

The build uses `process.env.GAME_NAME` (defaults to `template`) for the output
directory and metadata `@namespace`:

```sh
GAME_NAME=mygame bun run build
```
