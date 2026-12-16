import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { Search } from './components/Search/Search';
import { TestErrorButton } from './components/TestErrorButton';
import { SavedResults } from './components/SavedResults/SavedResults';
import { savedLocationsReducer } from './utils/savedLocationsReducer';
import type { Forecast } from './utils/fetchData';
import './styles.css';
import './weather-icons.css';
import { useEffect, useReducer } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { SavedLocation } from './types';

export function App() {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>('rs-weather', []);
  const [locations, dispatch] = useReducer(savedLocationsReducer, savedLocations);

  useEffect(() => {
    setSavedLocations(locations);
  }, [locations]);

  const onAdd = (payload: Forecast) => {
    dispatch({ type: 'ADD_LOCATION', payload });
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <ErrorBoundary>
        <div className="container">
          <Search onAdd={onAdd} />
          <SavedResults locations={locations} dispatch={dispatch} />
        </div>
        <TestErrorButton />
      </ErrorBoundary>
    </main>
  );
}
