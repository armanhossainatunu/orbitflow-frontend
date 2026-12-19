# OrbitFlow Frontend — Engineering & AI Agent Guide (`PROJECT_STRUCTURE.md`)

This file is the **single source of truth** for all engineers and AI coding agents working inside `orbitflow-frontend/`.

---

## 1. Tech Stack & Non-Negotiable Rules

| Layer | Approved Tooling | Forbidden Alternatives |
| --- | --- | --- |
| Framework | **Next.js (App Router, `src/`)**, React 19, TypeScript | Pages Router, JavaScript files |
| Package Manager | **`pnpm`** | `npm`, `yarn`, `bun` |
| UI Library | **Ant Design (`antd` + `@ant-design/nextjs-registry` + `@ant-design/icons`)** | Tailwind CSS, MUI, Chakra, shadcn/ui |
| Design Tokens | **Stitch-synced tokens** in `src/theme/tokens.ts` & `src/theme/antd-theme.ts` | Hardcoded arbitrary hex colors |
| Server State | **TanStack Query (`@tanstack/react-query`)** | SWR, manual `useEffect` fetching, storing API responses in Redux |
| Client / Global UI State | **Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)** | Unstructured global Context sprawl, raw `useDispatch` / `useSelector` |
| Forms & Validation | **TanStack Form (`@tanstack/react-form`) + `zod`** | `react-hook-form`, Formik, Yup |
| HTTP Client | **`ofetch`** via `src/lib/api/client.ts` | `axios`, raw unconfigured `fetch` |
| Linter & Formatter | **Biome (`biome.json`)** | ESLint, Prettier |
| Build Target | `output: "standalone"` in `next.config.ts` | — |

### Core Engineering Rules
1. **Use `ofetch`, never `axios`**: All HTTP calls must go through `apiClient` in `src/lib/api/client.ts` so `credentials: "include"`, `Authorization`, `x-organization-id`, and `401` refresh-token retry work consistently.
2. **State Separation Rule (CRITICAL)**:
   - **TanStack Query (`src/features/<module>/hooks/`)**: Owns all server/API data (fetching, caching, pagination, mutations, invalidation). **Do NOT duplicate API response arrays in Redux.**
   - **Redux Toolkit (`src/store/`)**: Owns strictly client/UI/cross-feature global state (sidebar collapsed state, active org/workspace selection, Kanban filters/drawer state, modals, preferences). Always use typed `useAppDispatch` and `useAppSelector` from `@/store`—never raw `useDispatch` / `useSelector`.
3. **Use TanStack Form + Zod, never `react-hook-form`**: `@tanstack/react-form` v1+ supports Zod directly via Standard Schema (`validators: { onSubmit: mySchema }`).
4. **Use Ant Design synced with Stitch tokens**: Never invent hex colors. Import tokens from `@/theme/tokens` and rely on `ConfigProvider` in `AppProviders`.
5. **Use Biome, never ESLint or Prettier**: No `any` (`noExplicitAny: "error"`), always use `import type` for type-only imports (`useImportType: "error"`), double quotes, semicolons, 2-space indentation.
6. **Keep `src/app/` thin**: Route files (`page.tsx`) should compose feature components from `src/features/<module>/components/` rather than containing business logic or API calls.

---

## 2. Folder Structure & Responsibilities

```text
orbitflow-frontend/
├── PROJECT_STRUCTURE.md            # Single source of truth for team & AI agents
├── .env.example                    # Required public environment variables
├── biome.json                      # Biome linter, formatter & import organizer config
├── next.config.ts                  # Next.js config (output: "standalone")
├── package.json                    # Dependencies and pnpm scripts
└── src/
    ├── app/                        # Next.js App Router routes (thin route shells only)
    │   ├── (auth)/                 # Public auth flows
    │   │   ├── login/
    │   │   ├── register/
    │   │   ├── verify-email/
    │   │   ├── forgot-password/
    │   │   ├── reset-password/
    │   │   └── accept-invitation/
    │   ├── (dashboard)/            # Authenticated Master Shell routes
    │   │   ├── dashboard/          # Command Dashboard
    │   │   ├── my-work/            # Personal task queue
    │   │   ├── portal/             # Client Portal
    │   │   ├── admin/              # Platform Console (SUPER_ADMIN)
    │   │   ├── workspaces/         # Workspaces Directory & Details
    │   │   ├── projects/           # Project Overview, Kanban, Timeline
    │   │   ├── deliverables/       # Client Deliverables & Approvals
    │   │   ├── notifications/      # Notifications Center
    │   │   └── settings/           # Organization Settings & Billing
    │   ├── payment/                # Payment gateway callbacks
    │   │   ├── success/
    │   │   ├── fail/
    │   │   └── cancel/
    │   ├── layout.tsx              # Root layout with Inter + Source Code Pro & AppProviders
    │   ├── globals.css             # Base reset & Stitch surface/foreground CSS variables
    │   └── page.tsx                # Entry page
    │
    ├── components/                 # App-wide shared components (NOT feature-specific)
    │   ├── layout/                 # Master Shell: Sidebar, Header, OrgSwitcher
    │   ├── providers/              # Client providers (AntdRegistry, ConfigProvider, QueryClient)
    │   └── ui/                     # Shared reusable Ant Design wrappers & badges
    │
    ├── features/                   # Self-contained domain modules (primary team workspace)
    │   ├── auth/
    │   ├── organizations/
    │   ├── workspaces/
    │   ├── projects/
    │   ├── tasks/
    │   ├── deliverables/
    │   ├── payments/
    │   └── notifications/
    │       ├── api/                # Feature-specific ofetch API functions
    │       ├── components/         # Feature-specific UI components & forms
    │       ├── hooks/              # Feature-specific TanStack Query/Mutation hooks
    │       ├── schemas/            # Feature-specific Zod schemas
    │       └── types/              # Feature-specific TypeScript interfaces
    │
    ├── hooks/                      # Global reusable React hooks (e.g., useDebounce, useMediaQuery)
    ├── lib/
    │   ├── api/                    # ofetch client, auth/org interceptors, error parser
    │   ├── query/                  # Centralized TanStack Query key factory
    │   └── utils/                  # Pure helpers and formatters (dates, currency, etc.)
    ├── schemas/                    # Shared cross-feature Zod schemas (pagination, IDs)
    ├── store/                      # Redux Toolkit client/UI state (makeStore, hooks, slices)
    │   ├── slices/                 # Domain UI slices (ui.slice.ts + future feature UI slices)
    │   ├── hooks.ts                # Typed useAppDispatch, useAppSelector, useAppStore
    │   ├── store.ts                # configureStore via per-request makeStore()
    │   └── index.ts                # Barrel export for store, hooks, and slice actions
    ├── types/                      # Global API response & RBAC role types
    ├── constants/                  # Route paths, role enums, status badge maps
    └── theme/                      # Stitch-extracted tokens & Ant Design ThemeConfig
```

---

## 3. Where Everything Lives

| Artifact Type | Location |
| --- | --- |
| **Routes / Pages** | `src/app/<group>/<route>/page.tsx` (thin wrapper rendering a feature component) |
| **API Functions** | `src/features/<module>/api/<module>.api.ts` (calling `apiClient` from `@/lib/api/client`) |
| **Query & Mutation Hooks** | `src/features/<module>/hooks/use-<name>.ts` (using `queryKeys` from `@/lib/query/query-keys`) |
| **Client / UI Redux Slices** | `src/store/slices/<name>.slice.ts` (registered in `src/store/store.ts` via PR) |
| **Redux Store & Typed Hooks** | `src/store/store.ts`, `src/store/hooks.ts`, `src/store/index.ts` |
| **Global Hooks** | `src/hooks/use-<name>.ts` |
| **Zod Schemas & Validators** | `src/features/<module>/schemas/<name>.schema.ts` (or `src/schemas/` if shared across features) |
| **Feature Types** | `src/features/<module>/types/<module>.types.ts` |
| **Global API / RBAC Types** | `src/types/api.ts` |
| **Feature Components** | `src/features/<module>/components/<ComponentName>.tsx` |
| **Shared UI / Shell Components** | `src/components/ui/` and `src/components/layout/` |
| **Theme & Tokens** | `src/theme/tokens.ts` and `src/theme/antd-theme.ts` |

---

## 4. Team Ownership & Git Branch Rules (6-Developer Parallel Workflow)

To allow 6 teammates to build in parallel without merge conflicts:

1. **Feature Isolation**: Each developer works strictly inside their assigned `src/features/<module>/` folder and corresponding `src/app/.../<route>/page.tsx`.
2. **Shared Files Protocol**:
   - Do **not** make uncoordinated edits to `src/theme/`, `src/lib/api/client.ts`, `src/types/api.ts`, or `src/components/layout/`.
   - If you need a new query key in `src/lib/query/query-keys.ts` or a new shared constant, keep the addition scoped to your module's namespace key.
3. **Suggested Module Split**:
   - **Dev 1**: `auth` + `organizations`
   - **Dev 2**: `components/layout` (Master Shell) + `workspaces`
   - **Dev 3**: `projects`
   - **Dev 4**: `tasks`
   - **Dev 5**: `deliverables` + Client Portal (`app/(dashboard)/portal/`)
   - **Dev 6**: `payments` + `notifications` + Admin Console (`app/(dashboard)/admin/`)
4. **Branch Naming**:
   - `feat/<module>-<short-description>` (e.g., `feat/projects-kanban-board`)
   - `fix/<module>-<short-description>` (e.g., `fix/auth-refresh-retry`)
   - `chore/<short-description>` (e.g., `chore/update-query-keys`)
5. **Pull Requests**: Keep PRs focused on a single feature or fix. Rebase on `main` before opening a PR.

---

## 5. Pre-Commit Checklist

Before every commit or PR, run both commands and confirm they pass with zero errors:

```bash
pnpm lint
pnpm build
```

---

## 6. Docker Cheat Sheet

Use Docker for consistent local development (with Windows hot-reload polling enabled) and lightweight standalone production builds:

```bash
# Start local development server on http://localhost:3000
docker compose up --build

# Stop and remove containers
docker compose down

# Run Biome lint/format inside the running dev container
docker compose exec frontend pnpm lint
docker compose exec frontend pnpm lint:fix

# Build the lightweight production image (runner stage)
docker build --target runner -t orbitflow-frontend:prod .
```

---

## 7. Server-First Architecture, Rendering & SEO Standards

### 7.1 Server Components by Default (RSC-First Rule)
- **Every `page.tsx` and `layout.tsx` MUST be a Server Component** — never put `"use client"` at the top of page or layout files.
- **Push `"use client"` to the smallest interactive leaf components** (e.g. `*.client.tsx` for TanStack Form forms, drag-and-drop Kanban boards, modals/drawers, charts, Socket.IO listeners, and theme toggles).
- **Pass server-fetched data as props** into Client Components instead of fetching unnecessarily on mount.

### 7.2 Rendering Strategy (SSG / ISR / SSR / CSR)
- **Public & Marketing Pages (`/`, `/pricing`)**: Use Static Generation (**SSG**) or Incremental Static Regeneration (**ISR** via `revalidate`) for maximum speed and SEO.
- **Authenticated Pages (`/dashboard`, `/my-work`, `/portal`, `/admin`, `/workspaces`, `/projects`, `/deliverables`, `/notifications`, `/settings`)**: Use Dynamic **SSR** with server-side auth checks and clean loading/error boundaries (`loading.tsx`, `error.tsx`), paired with **TanStack Query** (`queryKeys` in `src/lib/query/query-keys.ts`) for client caching, mutations, and real-time updates.
- **Interactive-Heavy Tools (Kanban DnD, Gantt Timeline, Rich Text Editors)**: Lazy-load with `next/dynamic` so initial page JS stays minimal.

### 7.3 SEO & Accessibility Standards
- Every public `page.tsx` must export `metadata` or `generateMetadata()`.
- Use semantic HTML (`<main>`, `<nav>`, `<header>`, `<section>`, single `<h1>` per page).
- Always use `next/image` for images and `next/font/google` for fonts (wired to Stitch design tokens in `src/app/layout.tsx`).
- Keep private/tenant routes (`/dashboard`, `/my-work`, `/portal`, `/admin`, `/workspaces`, `/projects`, `/deliverables`, `/notifications`, `/settings`, `/payment`, `/api`) out of `src/app/sitemap.ts` and disallowed in `src/app/robots.ts`.

### 7.4 Branch & PR Reminder
- Always work on feature branches (`feature/<module>-<task>` or `feat/<module>-<short-description>`), keep `main` clean, and verify `pnpm lint` and `pnpm build` pass before opening a PR.

---

## 8. Shared UI Component Inventory (`src/components/ui/`)

Always import shared UI primitives from `@/components/ui` instead of creating duplicate wrappers inside feature folders:

- `AppButton` (`app-button.tsx`): `primary`, `secondary`, `ghost`, and `destructive` variants aligned to Stitch.
- `AppCard` (`app-card.tsx`): Flat-elevated card with `1px` border (`highlighted` option for `2px` primary border).
- `StatusBadge` (`status-badge.tsx`): Semantic pills for `INTERNAL`, `CLIENT`, `CLIENT_VISIBLE`, `ACTIVE`, `ARCHIVED`, `IN_REVIEW`, `APPROVED`, `CHANGES_REQUESTED`, `OVERDUE`, `LOW`, `MEDIUM`, `HIGH`, and `URGENT`.
- `KpiCard` (`kpi-card.tsx`): Tabular-number metric card with label, optional trend badge, and optional icon.
- `PageHeader` (`page-header.tsx`): Title, muted subtitle, optional breadcrumb, and right-aligned action slot.
- `EmptyState` (`empty-state.tsx`): Centered empty state with icon, heading, description, and optional CTA.
- `SectionContainer` (`section-container.tsx`): Centered `max-width` container for public and shell sections.
- `LoadingSkeleton` (`loading-skeleton.tsx`): Reusable `card`, `table`, and `page` Ant Design skeletons.
- `ConfirmModal` (`confirm-modal.tsx`): Reusable confirmation dialog with destructive state support.
- `AvatarStack` (`avatar-stack.tsx`): Compact overlapping member avatars with tooltips.
- `ThemeToggle` (`theme-toggle.tsx`): Light/Dark mode switcher backed by `AppProviders` (`localStorage`).

Shared public layouts live in `src/components/layout/`:
- `PublicNavbar` (`public-navbar.tsx`) + `PublicNavbarMobile` (`public-navbar-mobile.client.tsx`)
- `PublicFooter` (`public-footer.tsx`)

---

## 9. Layouts & How to Work Inside Them

All route-group layouts are **already built and wired** as Server Components. Teammates (`Dev 1`–`Dev 6`) must **never recreate sidebars, navbars, headers, or footers** inside feature pages.

### 9.1 Route Group → Layout Mapping

| Route Group / Path | Layout File | Shell Component | What Is Already Provided |
| --- | --- | --- | --- |
| Public (`/`, `/pricing`, `/about`, `/privacy`) | `src/app/layout.tsx` (uses `PublicNavbar` + `PublicFooter` per page) | `PublicNavbar` + `PublicFooter` | Sticky navbar, mobile drawer, `ThemeToggle`, footer |
| Auth (`src/app/(auth)/*`) | `src/app/(auth)/layout.tsx` | `AuthShell` | Centered `420px` card, OrbitFlow logo, `ThemeToggle`, footer links |
| Dashboard (`src/app/(dashboard)/*`) | `src/app/(dashboard)/layout.tsx` | `AppShell` | Collapsible `260px` sidebar (Redux `sidebarCollapsed`), `60px` top header, `OrgSwitcher` (Redux `activeOrgId`), search trigger, notification popover, `ThemeToggle`, user menu, mobile drawer |
| Settings (`src/app/(dashboard)/settings/*`) | `src/app/(dashboard)/settings/layout.tsx` | `SettingsShell` | Settings breadcrumb, `PageHeader`, horizontal tabs (`General`, `Members`, `Billing`, `Audit Logs`, `Profile & Security`) |
| Project Detail (`projects/[projectId]/*`) | Wrap page content in `<ProjectShell>` | `ProjectShell` | Project breadcrumb, title + visibility/status badges, action slot, tabs (`Overview`, `Board`, `Timeline`, `Deliverables`) |
| Payment Callbacks (`src/app/payment/*`) | `src/app/payment/layout.tsx` | Minimal centered card | Clean header with OrbitFlow logo + `ThemeToggle`, centered `480px` `AppCard` |

### 9.2 `src/components/layout/` File Tree

```text
src/components/layout/
├── app-header.client.tsx          # Top 60px header (OrgSwitcher, search, notifications, user menu)
├── app-shell.tsx                  # Master App Shell (Sidebar + Header + main container)
├── app-sidebar.client.tsx         # Collapsible left sidebar + mobile drawer (Redux UI slice)
├── auth-shell.tsx                 # Centered auth card shell
├── index.ts                       # Barrel exports for all layout shells
├── project-shell.tsx              # Project detail header + breadcrumb shell
├── project-tabs.client.tsx        # Active-aware project sub-nav tabs
├── public-footer.tsx              # Public marketing footer
├── public-navbar-mobile.client.tsx
├── public-navbar.tsx              # Sticky public navbar
├── settings-shell.tsx             # Organization settings header shell
└── settings-tabs.client.tsx       # Active-aware settings sub-nav tabs
```

### 9.3 How to Add a New Page (Checklist)
1. **Create a thin Server Component route** in `src/app/<group>/<route>/page.tsx` (export `metadata` for public pages; never put `"use client"` on `page.tsx` or `layout.tsx`).
2. **Build feature logic inside `src/features/<module>/`**:
   - API calls with `apiClient` (`ofetch`) in `api/`
   - TanStack Query hooks (`queryKeys`) in `hooks/`
   - Zod schemas in `schemas/`
   - TypeScript interfaces in `types/`
   - Interactive UI components (`"use client"`) in `components/`
3. **Reuse shared primitives** from `@/components/ui` (`AppButton`, `AppCard`, `StatusBadge`, `KpiCard`, `PageHeader`, `EmptyState`, `ConfirmModal`, `LoadingSkeleton`, `AvatarStack`).
4. **Use Redux (`@/store`) strictly for client/UI state** (`useAppDispatch` / `useAppSelector` for `sidebarCollapsed`, `activeOrgId`, filters, modals) and **TanStack Query** for all server data.

### 9.4 6-Developer Ownership Table

| Developer | Assigned Modules & Routes |
| --- | --- |
| **Dev 1** | `src/features/auth/`, `src/features/organizations/`, `(auth)/*`, `(dashboard)/settings/*` |
| **Dev 2** | `src/components/layout/` (Master Shell), `src/features/workspaces/`, `(dashboard)/workspaces/*` |
| **Dev 3** | `src/features/projects/`, `(dashboard)/projects/*` |
| **Dev 4** | `src/features/tasks/`, `(dashboard)/my-work/`, `(dashboard)/dashboard/` |
| **Dev 5** | `src/features/deliverables/`, `(dashboard)/deliverables/`, `(dashboard)/portal/` |
| **Dev 6** | `src/features/payments/`, `src/features/notifications/`, `(dashboard)/notifications/`, `(dashboard)/admin/`, `payment/*` |

---

## 10. Authentication & RBAC Proxy (`src/proxy.ts`)

OrbitFlow uses Next.js 16's **`src/proxy.ts`** convention (never the deprecated `middleware.ts`) to provide fast edge/server-side route gating from the verified `accessToken` / `refreshToken` `HttpOnly` cookies (`orbitflow-backend/src/app/utils/authCookie.ts`).

### 10.1 Role → Allowed Routes Matrix

| Role (Backend Enum) | Default Home | Allowed Route Prefixes | Restricted / Redirected |
| --- | --- | --- | --- |
| `SUPER_ADMIN` (`PlatformRole`) | `/admin` | `/admin/*`, `/dashboard/*`, `/my-work/*`, `/portal/*`, `/workspaces/*`, `/projects/*`, `/deliverables/*`, `/notifications/*`, `/settings/*` | Auth routes → `/admin` |
| `ORG_ADMIN` (`OrganizationRole`) / `USER` (`PlatformRole`) | `/dashboard` | `/dashboard/*`, `/my-work/*`, `/portal/*`, `/workspaces/*`, `/projects/*`, `/deliverables/*`, `/notifications/*`, `/settings/*` | `/admin/*` → `/unauthorized` |
| `ORG_MEMBER`, `PROJECT_MANAGER`, `TEAM_MEMBER` | `/dashboard` | `/dashboard/*`, `/my-work/*`, `/workspaces/*`, `/projects/*`, `/deliverables/*`, `/notifications/*`, `/settings/*` (except billing) | `/admin/*`, `/settings/billing/*` → `/unauthorized` |
| `CLIENT`, `CLIENT_APPROVER`, `CLIENT_VIEWER` | `/portal` | `/portal/*` | `/admin/*` & internal routes (`/dashboard/*`, `/my-work/*`, `/workspaces/*`, `/projects/*`, `/deliverables/*`, `/notifications/*`, `/settings/*`) → `/unauthorized` |
| Unauthenticated | `/login` | `/`, `/pricing`, `/about`, `/privacy`, `/payment/*`, `/unauthorized`, `/login`, `/register`, `/verify-email`, `/forgot-password`, `/verify-reset-otp`, `/reset-password`, `/accept-invitation` | Protected routes → `/login?redirect=<encoded_url>` |

> **Note:** `/accept-invitation` always remains accessible (even when authenticated) so users can accept organization invitations seamlessly.

### 10.2 Protecting New Routes
1. Add any new public, auth, or protected route prefixes to `src/constants/routes.ts` (`PUBLIC_ROUTES`, `PUBLIC_PREFIXES`, `AUTH_ROUTES`, `PROTECTED_PREFIXES`, `INTERNAL_PREFIXES`).
2. Add any role-specific gate in `src/proxy.ts` and ensure `config.matcher` excludes static assets.
3. **Security Boundary Reminder:** `src/proxy.ts` provides fast route-level gating and UX redirects, while **`orbitflow-backend` (`authGuard`, `tenantGuard`, `rbacGuard`)** remains the authoritative security boundary for all API and tenant data access.
