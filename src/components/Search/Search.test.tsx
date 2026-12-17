import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Search } from './Search';
import { getForecast, type Forecast, type ForecastResponse } from '../../utils/fetchData';

vi.mock('../../utils/fetchData', () => ({
  getForecast: vi.fn(),
}));

const mockedGetForecast = vi.mocked(getForecast);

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

function deferredForecast() {
  let resolve!: (value: ForecastResponse) => void;
  const promise = new Promise<ForecastResponse>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe('Search', () => {
  beforeEach(() => {
    mockedGetForecast.mockReset();
  });

  it('shows loading, renders results, and adds a result', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    const { promise, resolve } = deferredForecast();
    mockedGetForecast.mockReturnValue(promise);
    render(<Search onAdd={onAdd} />);

    await user.type(screen.getByRole('textbox'), 'Moscow');
    await user.click(screen.getByRole('button', { name: 'Find' }));
    expect(screen.getByRole('heading', { name: 'Loading' })).toBeInTheDocument();

    await act(async () => {
      resolve({ ok: true, data: [forecast] });
    });

    expect(screen.getByText('Moscow, Russia (Moscow)')).toBeInTheDocument();
    expect(screen.getByText(/5°C/u)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '+ Add' }));
    expect(onAdd).toHaveBeenCalledWith(forecast);
  });

  it('ignores an empty query and shows API errors', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    mockedGetForecast.mockResolvedValue({ ok: false, error: 'API failed' });
    render(<Search onAdd={onAdd} />);

    await user.click(screen.getByRole('button', { name: 'Find' }));
    expect(mockedGetForecast).not.toHaveBeenCalled();

    await user.type(screen.getByRole('textbox'), 'Moscow');
    await user.click(screen.getByRole('button', { name: 'Find' }));
    expect(await screen.findByRole('heading', { name: 'API failed' })).toBeInTheDocument();
  });
});
