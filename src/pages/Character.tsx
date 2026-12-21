import { useOutletContext } from 'react-router';
import type { Character } from '../types/types';

export function Character() {
  const char = useOutletContext<Character>();
  return (
    <div className="outlet" style={{ positionAnchor: `--trigger${char.id}` }}>
      <p>Status: {char.status}</p>
      <p>Species: {char.species}</p>
      <p>Type: {char.type === '' ? '—' : char.type}</p>
      <p>Origin: {char.origin.name}</p>
      <p>Location: {char.location.name}</p>
    </div>
  );
}
