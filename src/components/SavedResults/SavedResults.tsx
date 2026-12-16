import { SavedWeatherCard } from './SavedWeatherCard';
import type { SavedLocation, SavedLocationsAction } from '../../types';

interface SavedResultsProps {
  locations: SavedLocation[];
  dispatch: (action: SavedLocationsAction) => void;
}

export function SavedResults({ locations, dispatch }: SavedResultsProps) {
  return (
    <div className="saved-results">
      {locations.map((l) => (
        <div key={l.id} className="location-card">
          <SavedWeatherCard location={l} dispatch={dispatch} />
        </div>
      ))}
    </div>
  );
}
