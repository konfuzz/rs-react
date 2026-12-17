import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SavedLocation } from '../../types';
import { getWeather } from '../../utils/fetchData';
import { SavedResults } from './SavedResults';
import { SavedWeatherCard } from './SavedWeatherCard';

vi.mock('../../utils/fetchData', () => ({
  getWeather: vi.fn(),
}));

const mockedGetWeather = vi.mocked(getWeather);

function makeLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
  return {
    id: '1',
    name: 'Moscow',
    country: 'Russia',
    admin: 'Moscow Oblast',
    latitude: 55.75,
    longitude: 37.62,
    units: 'metric',
    status: 'idle',
    ...overrides,
  };
}

describe('SavedResults and SavedWeatherCard', () => {
  beforeEach(() => {
    mockedGetWeather.mockReset();
  });

  it('renders a saved location and handles delete and refresh', async () => {
    const user = userEvent.setup();
    const dispatch = vi.fn();
    const location = makeLocation({
      status: 'success',
      weather: { tempC: 5, code: 3, fetchedAt: 1 },
    });

    render(<SavedResults locations={[location]} dispatch={dispatch} />);

    expect(screen.getByRole('heading', { name: 'Moscow' })).toBeInTheDocument();
    expect(screen.getByText(/5°C/u)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'REMOVE_LOCATION',
      payload: { id: '1' },
    });

    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'REFETCH_START',
      payload: { id: '1' },
    });
  });

  it('refetches a loading location and dispatches success', async () => {
    const dispatch = vi.fn();
    const weather = { tempC: 41, code: 1, fetchedAt: 2 };
    mockedGetWeather.mockResolvedValue([
      {
        id: '1',
        name: 'Moscow',
        latitude: 55.75,
        longitude: 37.62,
        units: 'imperial',
        weather,
      },
    ]);

    render(<SavedWeatherCard location={makeLocation({ status: 'loading' })} dispatch={dispatch} />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'REFETCH_SUCCESS',
        payload: { id: '1', weather },
      });
    });
  });
});
