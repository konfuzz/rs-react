import { WeatherCard } from './WeatherCard';
import type { Forecast } from '../../utils/fetchData';

interface SearchResultProps {
  apiError: { hasError: boolean; errorMessage: string };
  searchResults: Forecast[];
  isLoading: boolean;
  isVisible: boolean;
  onAdd: (payload: Forecast) => void;
}

export function SearchResultsWrapper({
  apiError,
  searchResults,
  isLoading,
  isVisible,
  onAdd,
}: SearchResultProps) {
  const resultsClass = 'search-results' + (isVisible ? '' : ' hidden');

  return (
    <div className={resultsClass}>
      {isLoading ? (
        <h2>Loading</h2>
      ) : apiError.hasError ? (
        <h2>{apiError.errorMessage}</h2>
      ) : searchResults.length > 0 ? (
        searchResults.map((r: Forecast) => <WeatherCard data={r} key={r.id} onAdd={onAdd} />)
      ) : (
        <h2>Nothing found</h2>
      )}
    </div>
  );
}
