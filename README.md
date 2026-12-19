# OrbitFlow Frontend

OrbitFlow is a workspace console for managing organizations and internal or client workspaces.

## Getting started

Install Node.js and pnpm, then run these commands from the project directory.

```powershell
pnpm install
Copy-Item .env.example .env.local
pnpm dev
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` to your backend API base URL. The default is `http://localhost:5000/api/v1`.

Open [http://localhost:3000](http://localhost:3000). Organization and workspace data come from the backend API.

## Available pages

| Route | Description |
| --- | --- |
| `/dashboard` | Organization overview and recent workspaces |
| `/settings` | Create, edit and select organizations and view members |
| `/workspaces` | Search, filter, create and edit workspaces |
| `/workspaces/[workspaceId]` | Workspace details, members and clients |

The master shell provides responsive navigation, an organization switcher and light and dark modes. Collaboration items marked Soon are placeholders for future modules.

## Project structure

```text
src/
  app/                       Next.js routes and layouts
  components/layout/         Master shell and organization selection
  components/providers/      Application providers
  components/ui/             Shared UI components
  features/organizations/    Organization UI, API, hooks and schemas
  features/workspaces/       Workspace UI, API, hooks and schemas
  lib/api/                   Shared API client
  lib/query/                 Query keys
  theme/                     Design tokens and Ant Design theme
```

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Run the production build |
| `pnpm format:check` | Check formatting with Biome |
| `pnpm format:fix` | Format source files with Biome |
| `pnpm lint:check` | Check source code with Biome |
| `pnpm lint:fix` | Apply Biome lint fixes |

## Stack

Next.js App Router, React, TypeScript, Ant Design, TanStack Query, TanStack Form, Zod, ofetch and Biome.

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for team ownership and project conventions.

