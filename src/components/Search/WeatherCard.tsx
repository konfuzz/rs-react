import type { Forecast } from '../../utils/fetchData';

export function WeatherCard({
  data: { weather, name, country, admin, units },
}: {
  data: Forecast;
}) {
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
      <button type="button">+</button>
    </div>
  );
}
