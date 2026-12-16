import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { Search } from './components/Search/Search';
import { TestErrorButton } from './components/TestErrorButton';
import { SavedResults } from './components/SavedResults/SavedResults';
import { savedLocationsReducer } from './utils/savedLocationsReducer';
import type { Forecast } from './utils/fetchData';
import './styles.css';
import './weather-icons.css';
import { useReducer } from 'react';

export function App() {
  const [locations, dispatch] = useReducer(savedLocationsReducer, []);

  const onAdd = (payload: Forecast) => {
    dispatch({ type: 'ADD_LOCATION', payload });
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <ErrorBoundary>
        <Search onAdd={onAdd} />
        <TestErrorButton />
        <SavedResults locations={locations} dispatch={dispatch} />
      </ErrorBoundary>
    </main>
  );
}
