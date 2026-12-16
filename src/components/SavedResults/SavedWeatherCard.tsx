import { useEffect } from 'react';
import type { SavedLocation, SavedLocationsAction } from '../../types';
import { getWeather, type Location } from '../../utils/fetchData';

interface SavedWeatherCardInterface {
  location: SavedLocation;
  dispatch: (action: SavedLocationsAction) => void;
}

export function SavedWeatherCard({ location, dispatch }: SavedWeatherCardInterface) {
  useEffect(() => {
    if (location.status === 'loading') {
      const abortController = new AbortController();
      const mappedLocation: Location = {
        id: location.id,
        name: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
      };
      getWeather([mappedLocation], location.units, abortController)
        .then((res) => {
          if (abortController.signal.aborted) return;
          if (res[0].weather) {
            dispatch({
              type: 'REFETCH_SUCCESS',
              payload: { id: location.id, weather: res[0].weather },
            });
          }
        })
        .catch((error) => {
          if (abortController.signal.aborted) return;
          const message = error instanceof Error ? error.message : 'Something went wrong...';
          dispatch({ type: 'REFETCH_ERROR', payload: { id: location.id, error: message } });
        });
      return () => abortController.abort();
    }
  }, [location, dispatch]);

  const onRefresh = (id: string) => {
    dispatch({ type: 'REFETCH_START', payload: { id } });
  };

  const onDelete = (id: string) => {
    dispatch({ type: 'REMOVE_LOCATION', payload: { id } });
  };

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
      <button type="button" onClick={() => onDelete(location.id)}>
        Delete
      </button>
      <button type="button" onClick={() => onRefresh(location.id)}>
        Refresh
      </button>
      {location.status === 'loading' && <p>Loading...</p>}
      {location.error && <p className="error">{location.error}</p>}
    </>
  );
}
