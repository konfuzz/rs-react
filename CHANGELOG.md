# Decision log — Character Catalog (Task 2)

## 2026-12-20 — Router choice

- **Did:** Chose the router to build the app with; no implementation yet.
- **Options considered:** React Router vs TanStack Router. Criteria: the API actually used (nested layouts, route params, search params), data-loading model, bundle/learning cost, and how it pairs with later state/query choices into a coherent stack. Reading: `docs/router.md` → Getting Started / API Reference; TanStack Router official docs.
- **Decision & justification:** React Router — the student said they have already tried TanStack Router and want to try something different.
- **Concepts explained:** The coaching approach (student decides and writes the code; coach presents options and reading). Overview of the task's decision points and the SPA Character Catalog scope.
- **TODO:** Next — data vs declarative mode for React Router.

## 2026-12-20 — Build order: visual first

- **Did:** Agreed to start with the visual layer (UI screens/layout) before wiring data fetching and routing; no code yet.
- **Options considered:** Default order (resolve remaining decisions → plan → data layer → UI) vs the student's preferred order (visual first). The student leads the order; the decision gate still applies to gated choices before implementation.
- **Decision & justification:** Student chose to build the visuals first — "I want to do the visual first."
- **Concepts explained:** What is flexible (order of work, component structure) vs fixed (task requirements; a logged decision + justification before implementing a gated step).
- **TODO:** Shape the visual plan — which screens/components first, static mock data, styling approach; keep the layout compatible with `Outlet` (nested layout + master-detail later).

## 2026-12-20 — React Router mode: declarative

- **Did:** Chose React Router declarative mode; no implementation yet.
- **Options considered:** Declarative (`BrowserRouter` + `Routes`/`Route`, component-driven fetching) vs data mode (`createBrowserRouter` + `RouterProvider`, route `loader`s/`errorElement`). Criteria: app size, where loading/error is handled, testability. Reading: `docs/router.md` → Getting Started / data-router links.
- **Decision & justification:** Declarative — the student said simplicity won and that the features needed (nested layout/`Outlet`, route params, search params, navigation, 404) are available in this mode, so there is no reason to add complexity.
- **Concepts explained:** Confirmed declarative mode covers the task's needs; noted the main difference — data mode adds route-level loaders/actions and `errorElement`, which are optional for this app.
- **TODO:** Next gated decision — URL schema for pagination / selected detail / search.

## 2026-12-20 — URL schema for pagination, detail, search

- **Did:** Implemented URL-driven state: pagination via `?page=`, search via `?search=`, and detail as a nested path route `/:id` under `/` (list renders the detail through `Outlet`). All routes wired with React Router declarative mode.
- **Options considered:** Query-based state for page/search + path param for detail vs an all-path schema (e.g. `/:page/:id`) or detail in query (e.g. `?details=1`). Criteria: shareable/bookmarkable links, back/forward behavior, keeping visible state in sync with the URL. Reading: `docs/router.md` → Basic Routing (URL values) and Hooks (`useSearchParams`, `useParams`).
- **Decision & justification:** Query params for `page`/`search` and a path param `/:id` for detail — student said this schema "seems logical". Alternatives were not considered.
- **Concepts explained:** None this step.
- **TODO:** Reconcile the default page with the task FAQ ("`?page=1` even by default"); unit-testing strategy; E2E scope.
