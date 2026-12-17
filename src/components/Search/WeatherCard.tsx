import type { Forecast } from '../../utils/fetchData';

export function WeatherCard({ data, onAdd }: { data: Forecast; onAdd: (data: Forecast) => void }) {
  const { weather, name, country, admin, units } = data;
  const temperatureUnits = units === 'metric' ? '°C' : '°F';
  return (
    <div className="search-card">
      <div className={`wi wi-wmo4680-${weather?.code ?? '0'}`}>
        &nbsp;{weather?.tempC ?? '~'}
        {temperatureUnits}
      </div>
      <p>
        {name}, {country} ({admin})
      </p>
      <button type="button" onClick={() => onAdd(data)}>
        + Add
      </button>
    </div>
  );
}
