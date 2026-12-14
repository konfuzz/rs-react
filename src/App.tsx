import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { Search } from './components/Search/Search';
import { TestErrorButton } from './components/TestErrorButton';
import './styles.css';
import './weather-icons.css';

export function App() {
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <ErrorBoundary>
        <Search />
        <TestErrorButton />
      </ErrorBoundary>
    </main>
  );
}
