/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { BrowserRouter, Routes, Route } from 'react-router';
import { About } from './pages/About';
import { Main } from './pages/Main';
import { NotFound } from './pages/NotFound';
import { Character } from './pages/Character';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />}>
          <Route path=":id" element={<Character />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="not-found" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
