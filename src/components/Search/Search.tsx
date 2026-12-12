import { useState } from 'react';
import { type SyntheticEvent } from 'react';

export function Search() {
  const [unit, setUnit] = useState('celsius');
  const onUnitSelect = (e: SyntheticEvent<HTMLSelectElement>) => setUnit(e.currentTarget.value);

  return (
    <section className="search-wrapper">
      <form>
        <input type="text" />
        <button>Find</button>
        <select name="units" onChange={onUnitSelect} value={unit}>
          <option value="celsius">Celsius</option>
          <option value="fahrenheit">Fahrenheit</option>
        </select>
      </form>
      <div className="search-results">
        <div className="search-card">
          <div className="wi wi-wmo4680-68"></div>
          <p>Location</p>
          <p>+35deg</p>
        </div>
      </div>
    </section>
  );
}
