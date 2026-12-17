# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — Search behavior for the city query

- **Did:** Settled the flow of the Search button and scaffolded `Search` (controlled city input, units selector, a weather-icon demo). No search logic implemented yet.
- **Options considered:** (A) one geocoding call, then a single forecast call for all matches, render a weather card per match, any card addable to favourites; (B) take only the first ranked match; (C) show the candidate list without weather and fetch on click. Criteria + reading pointed to: `docs/TASK.md` Features 2/3/4/6 and `docs/README.md` → _Data fetching & cleanup_ → `docs/hooks.md` (`useEffect`) — request count, loading/error semantics, how same-named cities are told apart, state-model/testability cost, closeness to Feature 3's wording.
- **Decision & justification:** A — in the student's words: Open-Meteo supports many coordinates in one forecast request, so it stays a single request; it is simple yet actually solves the task, whereas B can only ever show the first match (a user who meant the other “Moscow” is stuck) and C forces extra steps when one would do.
- **Concepts explained:** weather-icons font — `.wi` supplies `font-family`, `.wi-*` only supplies the glyph via `:before`, so both classes are needed and literal text inside `<i>` is redundant; the multi-location forecast endpoint returns an **array** (a single location returns an **object**), matched to the candidates by order.
- **TODO:** define what “loading” and “error” mean for a multi-result search (Feature 3 wants one indicator + a clear error); reconcile units values (`celsius`/`fahrenheit` currently) with the canonical `Units = 'metric' | 'imperial'`; still open — `useState` vs `useReducer` for the collection.

## 2026-12-12 — Associating forecast results with geocoding candidates

- **Did:** Reviewed the first cut of the search fetch (`components/Search/Search.tsx`, `utils/fetchData.ts`). Found 8 TypeScript errors (untyped `useState([])` → `never[]`; untyped `await res.json()` → implicit `any` in `.map`) plus runtime issues (index misalignment after filtering, no cleanup/abort, no error handling, stray `console.log`, a `throw` used for validation, uncontrolled input).
- **Options considered:** how to associate forecast results with candidates — (1) filter coordinates once and match against the filtered array; (2) don’t filter and match `geoJson.results[i]` directly; (3) carry coordinates + metadata together in one object per candidate. Criteria + reading: number of sources of truth, whether the structure survives filtering, how typeable it is, how easily it maps to `SavedLocation`.
- **Decision & justification:** (2) — in the student’s words: passing an invalid coordinate makes the whole forecast request fail with HTTP 400 anyway, and geocoding always returns numeric lat/lon, so filtering is dead code; better to handle errors instead.
- **Concepts explained:** the forecast response order follows the order of the coordinates sent, so with a single unfiltered source array (`geoJson.results`) index-matching becomes correct by construction; the separate response-shape hazard (one location → object, several → array).
- **TODO:** normalise object-vs-array forecast response; make the city input controlled (Feature 2); move units to canonical `metric`/`imperial`; add empty/error/not-found UI; no `useEffect` cleanup/abort yet; still open — `useState` vs `useReducer` for the collection.

## 2026-12-12 — Type safety & forecast response shape

- **Did:** Cleared the 8 TypeScript errors: added a `Forecast` type and typed the state; removed the dead coordinate filter (single source of truth) so index-matching is correct by construction; normalised the object-vs-array forecast response with `Array.isArray`; extracted `mapForecast`; removed `console.log` and the unused `checkCoordinates`. `tsc --noEmit` and `oxlint` are now both clean.
- **Options considered:** — (no new user decision this step; implements the already-logged search decision and applies the earlier review notes).
- **Decision & justification:** No new decision — this step is type-safety and response-shape hardening of the previously logged search behaviour.
- **Concepts explained:** `tsc` (type-checker) vs `oxlint` (non-type-aware, fast) and why a green lint ≠ typed code; `Forecast[] | []` is redundant; `any` still flows in at the `res.json()` boundary even though the annotations look typed.
- **TODO:** the effect fires on mount with an empty query; no `useEffect` cleanup/abort; no `res.ok`/`.catch` error handling; `throw` used for input validation; input still uncontrolled (Feature 2); units still `celsius`/`fahrenheit`; order assumption not documented; `useState` vs `useReducer` still open.

## 2026-12-12 — Where fetch errors are handled

- **Did:** Decided the error-handling contract between `getForecast` and the component. The current attempt (`getForecast` catches and `console.log`s, with no return → `TS2366`; and resolves `undefined` → `setSearchResults(undefined)` → render crash on every re-search, since cleanup aborts the previous request) is to be reworked.
- **Options considered:** (A) util throws, component `try/catch` in the effect; (B) util catches and returns a discriminated result `{ ok: true; data } | { ok: false; error }`; (C) util returns `[]` on error. Criteria + reading: telling “not found” apart from “failed”; who owns the user-facing message; ignoring `AbortError` while surfacing real errors; clean console; testability — per `docs/TASK.md` Features 3 & 6, the `docs/README.md` error-boundary link, and `docs/hooks.md` (`useEffect` cleanup/abort).
- **Decision & justification:** B — in the student’s words: it lets us tell an error apart from expected behaviour.
- **Concepts explained:** the cause of `TS2366` (the `catch` path falls through and returns `undefined`); why swallowing makes the promise resolve to `undefined` and crash the render, and why that fires on every re-search (cleanup aborts the previous request → `AbortError`).
- **TODO:** define what the util returns on `AbortError` (must not surface as an error); the component must branch on `ok` instead of `.then(setSearchResults)`; still open — mount-guard added and cleanup/abort added; uncontrolled input (Feature 2); canonical units; not-found vs error UI; `useState` vs `useReducer`.

## 2026-12-16 — Search input, loading/empty handling & fetch cleanup

- **Did:** Finished the search-side UI: made the city input controlled (`value`/`onChange` with `useState`); switched units to the canonical `Units` (`metric`/`imperial`) with a celsius/fahrenheit mapping only at the API boundary; added a guard so an empty submit no longer sticks `isLoading`; hid the results block until the first search (`isVisible` + `.hidden`); removed a leftover `console.log('piupiu')`; extracted `getWeather` out of `getForecast` so per-item refetch can reuse it.
- **Options considered:** — (no new user decision this step; implements the already-logged search decision and applies earlier review notes).
- **Decision & justification:** No new decision — UI/behaviour polish of the previously logged search behaviour.
- **Concepts explained:** controlled vs uncontrolled inputs; why `throw` inside an event handler bypasses the Error Boundary (it only catches render/lifecycle errors); that an empty-query reset belongs in the event, not the effect (avoiding `react(set-state-in-effect)`); that `max-lines-per-function` is an oxlint _warning_ and does not fail `pnpm lint`.
- **TODO:** the per-item refetch effect still needs cleanup/abort (Feature 6); `getWeather` failures are currently unhandled; Features 5 (`useLocalStorage`) and 8 (tests) not started.

## 2026-12-16 — State tool for the saved-locations collection: useReducer

- **Did:** Built the Feature 4 skeleton on `useReducer`: `SavedLocationsAction` discriminated union + `WeatherSnapshot` in `types.ts`; a pure `savedLocationsReducer` (`ADD_LOCATION` with de-duplication, `REMOVE_LOCATION`, `REFETCH_START`/`SUCCESS`/`ERROR`) in `utils/savedLocationsReducer.ts`; `useReducer` in `App` with `onAdd` threaded through `Search` → `SearchResults` → `WeatherCard`; and `SavedResults` + `SavedWeatherCard` for the list.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection + per-item `idle → loading → success/error` lifecycle. Criteria: how add/remove/refetch stay consistent as the collection changes; how each item's lifecycle is expressed; how the update logic can be unit-tested in isolation. Reading: `docs/hooks.md` → _Basic Hooks_ (`useState`) and _Advanced Hooks_ (`useReducer`).
- **Decision & justification:** `useReducer` — in the student's words: it is the more convenient option for this case; there are several possible states with fields that depend on them, so with `useState` the logic would be smeared across handlers, whereas here it is a single pure function that can be tested without mounting components.
- **Concepts explained:** discriminated-union action modelling; why a pure reducer is testable in isolation (Feature 8); that `StrictMode` double-invokes effects in dev (duplicate refetch requests); that an unhandled rejection from `getWeather` leaves an item stuck in `loading` and makes the reducer's `REFETCH_ERROR` path dead code.
- **TODO:** add cleanup/abort + a stale guard to the per-item effect, and a `.catch` that dispatches `REFETCH_ERROR`; decide the custom-hook boundary (Feature 5 `useLocalStorage`, extracting the fetch effect); decide the testing strategy; Features 5 & 8 still to do.

## 2026-12-16 — Error contract for per-item refetch (pragmatic)

- **Did:** Wired per-item refetch failures through to the reducer: a `.catch` dispatches `REFETCH_ERROR`, plus a stale guard (`signal.aborted` before `dispatch`) and effect cleanup (`return () => abortController.abort()`).
- **Options considered:** how a refetch error reaches `dispatch` — (A) reuse the existing discriminated `{ ok, error }` result by giving `getWeather` the same contract; (B) catch locally in the effect and dispatch from there. Criteria: one consistent error mechanism across the project vs effort against the submission deadline and whether it required refactoring `getWeather`.
- **Decision & justification:** B — in the student's words: a conscious choice because there is no time to properly refactor `getWeather` before the deadline; not the ideal solution, but it works and lets them keep moving. (The `getWeather` refactor to a single `{ ok, error }` contract is deferred.)
- **Concepts explained:** why an effect's own `abort()` rejects with `AbortError` that lands in the `.catch`, so an aborted request must be ignored rather than dispatched as an error (Feature 6 — "ignore stale responses"; `StrictMode` double-invoke in dev triggers this spuriously); that `else[...]` is an expression, not an `else { … }` block.
- **TODO:** ignore `AbortError` / guard on `signal.aborted` in the `.catch` so aborts don't surface as errors; fix the `else[...]` typo; later refactor `getWeather` to the `{ ok, error }` contract; Features 5 & 8 outstanding; deploy the app.

## 2026-12-16 — Persistence via a custom `useLocalStorage` hook (Feature 5)

- **Did:** Decision to persist saved locations through a reusable `useLocalStorage` hook (implementation to follow).
- **Options considered:** persistence as a custom hook vs inline in a component. Criteria: reusability across components; testability in isolation. Reading: `docs/README.md` → _Extracting a custom hook_ → `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** extract `useLocalStorage` — in the student's words: the localStorage read/write will be called from different components, so it deserves its own hook.
- **Concepts explained:** what a custom hook is (a function that reuses stateful logic via other hooks) and the usual triggers for extraction — reuse across components and/or testability in isolation; that the task itself mandates persistence through this hook rather than inline in a component.
- **TODO:** design the hook signature (`<T>` generic, typed lazy initial read, setter without `any`, guarded `JSON.parse`); decide how the `useReducer` collection connects to the hook (who owns the persisted value); Feature 8 tests still to come.

## 2026-12-16 — Wiring persistence: reducer owns the collection, `useLocalStorage` persists

- **Did:** Wired Feature 5 in `App`: `useLocalStorage<SavedLocation[]>('rs-weather', [])` supplies the reducer's initial value, and an effect writes `locations` back through the hook's setter (`setLocalstorage(locations)`); added the `try/catch` fallback in the hook's lazy initializer; removed a stray `saveData` prop that made `SavedResults` fail typing.
- **Options considered:** how the reducer-owned collection connects to the persisted value — (A) the hook owns the value like `useState`; (B) `useReducer` stays the single owner while the hook only reads the initial value and writes on change; (C) a persisted-reducer wrapper. Criteria: single source of truth for the list; read+write staying inside the hook (Feature 5); testability.
- **Decision & justification:** B — in the student's words: it is the logical choice; they did not see why it should be done another way. (Reason is thin; the specific trade-off was not articulated.)
- **Concepts explained:** that the hook's state is a mirror of the reducer-owned list here; that both the read and the write stay inside the hook rather than inline in the component (Feature 5); the alternatives (A/C) and what they trade away.
- **TODO:** Feature 8 (tests + coverage ≥80%); deploy the app; still deferred — `getWeather` refactor to a single `{ ok, error }` contract.

## 2026-12-16 — Testing strategy (Feature 8)

- **Did:** Wrote the Vitest + RTL suite: pure `savedLocationsReducer` (add/update/remove + refetch lifecycle); `useLocalStorage` via `renderHook` (initial read, write, corrupt-JSON fallback); `Search` behaviour (loading → results, empty query, API error); `SavedResults`/`SavedWeatherCard` (render, add/delete/refresh); `ErrorBoundary` fallback + log; and an `App` integration test (add → persist, load from localStorage on startup).
- **Options considered:** what deserves a test vs an implementation detail; how to assert (behaviour vs internals); how to mock the network. Criteria + reading per `docs/README.md` → _Testing strategy_ → Vitest · React Testing Library.
- **Decision & justification:** test user-facing contracts, not internals — in the student's words: the pure reducer logic (add/remove and the refetch cycle), the `useLocalStorage` hook (read, write, corrupt JSON), the search and saved-card UI (loading → result/error, add/delete/refresh buttons) and the ErrorBoundary fallback, because breaking those breaks the functionality, whereas function names, state and DOM classes may change during refactoring. Behaviour is asserted through RTL + `userEvent`, finding elements by accessible role and visible text (textbox, button, heading) rather than internal state; the network is fully isolated — the module mocked with `vi.mock` (`getForecast`/`getWeather`) in component tests, and the global `fetch` stubbed with `vi.stubGlobal` and fake Responses in the `fetchData` test, so there are no real HTTP requests and the tests are deterministic.
- **Concepts explained:** behaviour vs implementation-detail testing; role-based queries; mocking at the module boundary vs stubbing a global.
- **TODO:** raise coverage — untested branches: `fetchData` error/empty/multi-result paths; `SavedWeatherCard` error path (`REFETCH_ERROR`) and abort; reducer `default`; "Nothing found" and imperial `°F` UI; ErrorBoundary reload; `useLocalStorage` updater/key-change. Run `pnpm coverage`. Also: deploy the app.

## 2026-12-16 — Error Boundary design (Feature 7)

- **Did:** The `ErrorBoundary` is a class component wrapping the app's working subtree in `App` (`Search`, `TestErrorButton`, `SavedResults`); its fallback shows the thrown error's message (or a generic one) plus a Reload button that resets `hasError`; `componentDidCatch` logs the error via `console.error`; `TestErrorButton` triggers a render error to demonstrate that the boundary catches it.
- **Options considered:** where the boundary sits (which subtree) and how recovery works — criteria per `docs/README.md` → the React Error Boundary link: which subtree to protect, what the fallback shows, how the user retries, what is logged vs surfaced, and how the test button demonstrates it. Concept stated plainly: the boundary is the one allowed class component because hooks cannot catch render errors.
- **Decision & justification:** a single boundary around the whole application — in the student's words: network/fetch errors are already handled elsewhere, so little can go wrong there, and wrapping the whole app insures against the unforeseen.
- **Concepts explained:** that an Error Boundary only catches errors thrown during rendering / lifecycle / constructors — not in event handlers or async code — which is _why_ the manual fetch-error handling means those errors never reach the boundary (not merely because "we handled them"); introduced the coarse-grained vs nested-boundary trade-off.
- **TODO:** student to weigh the single-boundary trade-off (any render error blanks the whole UI vs nested boundaries keeping the rest alive); student's take on fallback content / recovery / logging not yet stated; deploy the app.
