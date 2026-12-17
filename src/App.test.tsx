import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import type { SavedLocation } from './types';
import { getForecast, type Forecast } from './utils/fetchData';

vi.mock('./utils/fetchData', () => ({
  getForecast: vi.fn(),
}));

const mockedGetForecast = vi.mocked(getForecast);

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    mockedGetForecast.mockReset();
  });

  it('renders the starting heading', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Weather Dashboard' })).toBeInTheDocument();
  });

  it('adds a searched location to the saved list and persists it', async () => {
    const user = userEvent.setup();
    const forecast: Forecast = {
      id: '1',
      name: 'Moscow',
      country: 'Russia',
      admin: 'Moscow',
      latitude: 55.75,
      longitude: 37.62,
      units: 'metric',
      weather: { tempC: 5, code: 3, fetchedAt: 1 },
    };
    mockedGetForecast.mockResolvedValue({ ok: true, data: [forecast] });
    render(<App />);

    await user.type(screen.getByRole('textbox'), 'Moscow');
    await user.click(screen.getByRole('button', { name: 'Find' }));
    expect(await screen.findByText('Moscow, Russia (Moscow)')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '+ Add' }));

    expect(screen.getByRole('heading', { name: 'Moscow' })).toBeInTheDocument();
    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem('rs-weather') ?? '[]') as SavedLocation[];
      expect(stored).toHaveLength(1);
      expect(stored[0]).toMatchObject({ id: '1', name: 'Moscow', status: 'idle' });
    });
  });

  it('loads saved locations from localStorage on startup', () => {
    const saved: SavedLocation[] = [
      {
        id: '1',
        name: 'Moscow',
        latitude: 55.75,
        longitude: 37.62,
        units: 'metric',
        status: 'idle',
      },
    ];
    localStorage.setItem('rs-weather', JSON.stringify(saved));

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Moscow' })).toBeInTheDocument();
  });
});
