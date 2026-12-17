import { useEffect, useState } from 'react';
import { type SyntheticEvent } from 'react';
import { type Units } from '../../types';
import { getForecast, type Forecast } from '../../utils/fetchData';
import { SearchResultsWrapper } from './SearchResults';

interface SearchState {
  query: string;
  units: Units;
}

export function Search({ onAdd }: { onAdd: (payload: Forecast) => void }) {
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState<SearchState>({ query: '', units: 'metric' });
  const [searchResults, setSearchResults] = useState<Forecast[]>([]);
  const [apiError, setApiError] = useState({ hasError: false, errorMessage: '' });
  const [query, setQuery] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [isVisible, setIsVisible] = useState(false);

  const onSearch = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    setIsVisible(true);
    setSearch({ query, units });
  };

  useEffect(() => {
    if (!search.query.trim()) return;
    const abortController = new AbortController();
    getForecast(search.query, search.units, abortController).then((json) => {
      if (abortController.signal.aborted) return;
      setIsLoading(false);
      if (json.error) {
        setApiError({ hasError: true, errorMessage: json.error });
      } else {
        setApiError({ hasError: false, errorMessage: '' });
        setSearchResults(json.data ?? []);
      }
    });

    return () => abortController.abort();
  }, [search]);

  return (
    <section className="search-wrapper">
      <form onSubmit={onSearch}>
        <input
          type="text"
          name="query"
          onChange={(e: SyntheticEvent<HTMLInputElement>) => setQuery(e.currentTarget.value)}
          value={query}
        />
        <button type="submit">Find</button>
        <select
          name="units"
          defaultValue="metric"
          onChange={(e: SyntheticEvent<HTMLSelectElement>) =>
            setUnits(e.currentTarget.value as Units)
          }
        >
          <option value="metric">Celsius</option>
          <option value="imperial">Fahrenheit</option>
        </select>
      </form>
      <SearchResultsWrapper
        apiError={apiError}
        searchResults={searchResults}
        isLoading={isLoading}
        isVisible={isVisible}
        onAdd={onAdd}
      />
    </section>
  );
}
