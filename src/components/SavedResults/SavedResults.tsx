import { SavedWeatherCard } from './SavedWeatherCard';
import type { SavedLocation, SavedLocationsAction } from '../../types';

interface SavedResultsProps {
  locations: SavedLocation[];
  dispatch: (action: SavedLocationsAction) => void;
}

export function SavedResults({ locations, dispatch }: SavedResultsProps) {
  return (
    <div className="saved-results">
      {locations.length > 0 ? (
        locations.map((l) => (
          <div key={l.id} className="location-card">
            <SavedWeatherCard location={l} dispatch={dispatch} />
          </div>
        ))
      ) : (
        <h2>Nothing saved yet</h2>
      )}
    </div>
  );
}
