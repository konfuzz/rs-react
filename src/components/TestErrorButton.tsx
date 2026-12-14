import { useState } from 'react';

export function TestErrorButton() {
  const [throwError, setThrowError] = useState(false);
  if (throwError) throw new Error('Simulated error');
  const handleClick = () => setThrowError(true);
  return <button onClick={handleClick}>Silmulate Error</button>;
}
