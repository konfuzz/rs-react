import { useEffect } from 'react';
import type { SavedLocation, SavedLocationsAction } from '../../types';

interface SavedWeatherCardInterface {
  location: SavedLocation;
  dispatch: (action: SavedLocationsAction) => void;
}

export function SavedWeatherCard({ location, dispatch }: SavedWeatherCardInterface) {
  useEffect(() => {
    if (location.status === 'loading') {
      console.log('loading');
    }
  }, [location]);

  const onRefresh = (id: string) => {
    dispatch({ type: 'REFETCH_START', payload: { id } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'REMOVE_LOCATION', payload: { id } });
  };

  switch (location.status) {
    case 'loading':
      return <h3>Loading...</h3>;
    case 'error':
      return <h3>Error</h3>;
    default:
      return (
        <>
          <h3>{location.name}</h3>
          <p>{location.country}</p>
          <p>{location.admin}</p>
          <p>
            Lat: {location.latitude}, Lon: {location.longitude}
          </p>
          {location.weather && (
            <div className="weather-info">
              <div className={`wi wi-wmo4680-${location.weather?.code ?? '0'}`}>
                {location.weather.tempC}°{location.units === 'metric' ? 'C' : 'F'}
              </div>
            </div>
          )}
          <button type="button" onClick={() => onDelete(String(location.id))}>
            Delete
          </button>
          <button type="button" onClick={() => onRefresh(location.id)}>
            Refresh
          </button>
          {location.error && <p className="error">{location.error}</p>}
        </>
      );
  }
}
