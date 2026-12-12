# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — Search behavior for the city query

- **Did:** Settled the flow of the Search button and scaffolded `Search` (controlled city input, units selector, a weather-icon demo). No search logic implemented yet.
- **Options considered:** (A) one geocoding call, then a single forecast call for all matches, render a weather card per match, any card addable to favourites; (B) take only the first ranked match; (C) show the candidate list without weather and fetch on click. Criteria + reading pointed to: `docs/TASK.md` Features 2/3/4/6 and `docs/README.md` → _Data fetching & cleanup_ → `docs/hooks.md` (`useEffect`) — request count, loading/error semantics, how same-named cities are told apart, state-model/testability cost, closeness to Feature 3's wording.
- **Decision & justification:** A — in the student's words: Open-Meteo supports many coordinates in one forecast request, so it stays a single request; it is simple yet actually solves the task, whereas B can only ever show the first match (a user who meant the other “Moscow” is stuck) and C forces extra steps when one would do.
- **Concepts explained:** weather-icons font — `.wi` supplies `font-family`, `.wi-*` only supplies the glyph via `:before`, so both classes are needed and literal text inside `<i>` is redundant; the multi-location forecast endpoint returns an **array** (a single location returns an **object**), matched to the candidates by order.
- **TODO:** define what “loading” and “error” mean for a multi-result search (Feature 3 wants one indicator + a clear error); reconcile units values (`celsius`/`fahrenheit` currently) with the canonical `Units = 'metric' | 'imperial'`; still open — `useState` vs `useReducer` for the collection.
