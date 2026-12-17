import { afterEach, describe, expect, it, vi } from 'vitest';
import { getForecast, type Location } from './fetchData';

function jsonResponse(data: unknown): Response {
  return { ok: true, json: () => Promise.resolve(data) } as unknown as Response;
}

const moscow: Location = {
  id: '1',
  name: 'Moscow',
  latitude: 55.75,
  longitude: 37.62,
};

describe('fetchData', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches geocoding and weather data', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse({ results: [moscow], generationtime_ms: 1 }))
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: 5, weather_code: 3 } }));
    vi.stubGlobal('fetch', fetchMock);

    const result = await getForecast('Moscow', 'metric', new AbortController());

    expect(result.ok).toBe(true);
    expect(result.data?.[0]).toMatchObject({
      id: '1',
      name: 'Moscow',
      units: 'metric',
      weather: { tempC: 5, code: 3 },
    });
  });
});
