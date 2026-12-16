import type { SavedLocation, SavedLocationsAction } from '../types';

function updateLocationById(
  items: SavedLocation[],
  id: string,
  updater: (item: SavedLocation) => SavedLocation,
): SavedLocation[] {
  return items.map((item) => (item.id === id ? updater(item) : item));
}

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION': {
      const exists = state.some((item) => item.id === action.payload.id);
      if (exists) {
        return updateLocationById(state, action.payload.id, (item) => ({
          ...item,
          units: action.payload.units,
          weather: action.payload.weather,
          status: 'idle',
          error: undefined,
        }));
      }

      return [
        ...state,
        {
          ...action.payload,
          status: 'idle',
          error: undefined,
        },
      ];
    }

    case 'REMOVE_LOCATION':
      return state.filter((item) => item.id !== action.payload.id);

    case 'REFETCH_START':
      return updateLocationById(state, action.payload.id, (item) => ({
        ...item,
        status: 'loading',
        error: undefined,
      }));

    case 'REFETCH_SUCCESS':
      return updateLocationById(state, action.payload.id, (item) => ({
        ...item,
        status: 'success',
        weather: action.payload.weather,
        error: undefined,
      }));

    case 'REFETCH_ERROR':
      return updateLocationById(state, action.payload.id, (item) => ({
        ...item,
        status: 'error',
        error: action.payload.error,
      }));

    default:
      return state;
  }
}
