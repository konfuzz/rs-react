import type { SavedLocation, Units } from '../types';

const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search?name=';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast?';

interface GeoData {
  results?: Location[];
  generationtime_ms: number;
}

interface Weather {
  current: WeatherCurrent;
  [key: string]: unknown;
}

interface WeatherCurrent {
  temperature_2m: number;
  weather_code: number;
}

export interface Location {
  id: string;
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  [key: string]: unknown;
}

export interface ForecastResponse {
  data?: Forecast[];
  ok: boolean;
  error?: string;
}

export type Forecast = Omit<SavedLocation, 'status'>;

export async function getForecast(
  query: string,
  units: Units,
  abortController: AbortController,
): Promise<ForecastResponse> {
  try {
    const geoData = await fetch(GEO_API_URL + encodeURIComponent(query), {
      signal: abortController.signal,
    });
    if (!geoData.ok) throw new Error('Error fetching geocoding data');
    const geoJson = (await geoData.json()) as GeoData;

    if (!geoJson.results) return { data: [], ok: true };
    const locations = geoJson.results;

    const result = await getWeather(locations, units, abortController);

    return { data: result, ok: true };
  } catch (error) {
    let message: string;
    if (error instanceof Error) {
      message = error.message;
    } else {
      message = 'Unknown error';
    }
    return { ok: false, error: message };
  }
}

export async function getWeather(
  locations: Location[],
  units: Units,
  abortController: AbortController,
): Promise<Forecast[]> {
  const temperatureUnits = getTemperatureUnits(units);

  const params = new URLSearchParams({
    latitude: locations.map((r) => r.latitude).join(','),
    longitude: locations.map((r) => r.longitude).join(','),
    current: 'temperature_2m,weather_code',
    temperature_unit: temperatureUnits,
  }).toString();

  const weatherData = await fetch(WEATHER_API + params, { signal: abortController.signal });
  if (!weatherData.ok) throw new Error('Error fetching weather data');
  const weatherJson = (await weatherData.json()) as Weather | Weather[];

  const result = Array.isArray(weatherJson)
    ? weatherJson.map((item, i) => mapForecast(locations[i], item.current, units))
    : [mapForecast(locations[0], weatherJson.current, units)];

  return result;
}

function mapForecast(geoItem: Location, forecastCurrent: WeatherCurrent, units: Units): Forecast {
  return {
    id: String(geoItem.id),
    name: geoItem.name,
    country: geoItem.country,
    admin: geoItem.admin1,
    latitude: geoItem.latitude,
    longitude: geoItem.longitude,
    units: units,
    weather: {
      tempC: forecastCurrent.temperature_2m,
      code: forecastCurrent.weather_code,
      fetchedAt: Date.now(),
    },
  };
}

function getTemperatureUnits(units: Units) {
  return units === 'imperial' ? 'fahrenheit' : 'celsius';
}
