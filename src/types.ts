export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface WeatherSnapshot {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface SavedLocation {
  id: string;
  name: string;
  country?: string;
  admin?: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: WeatherSnapshot;
  status: Status;
  error?: string;
}

export type SavedLocationsAction =
  | { type: 'ADD_LOCATION'; payload: Omit<SavedLocation, 'status' | 'error'> }
  | { type: 'REMOVE_LOCATION'; payload: { id: string } }
  | { type: 'REFETCH_START'; payload: { id: string } }
  | { type: 'REFETCH_SUCCESS'; payload: { id: string; weather: WeatherSnapshot } }
  | { type: 'REFETCH_ERROR'; payload: { id: string; error: string } };
