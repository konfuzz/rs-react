import { NavLink, useLocation } from 'react-router';
import type { Character } from '../../types/types';
import './styles.css';

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const { search } = useLocation();

  return (
    <div className="character-card" style={{ anchorName: `--trigger${character.id}` }}>
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <NavLink to={{ pathname: `/${character.id}`, search }}>Show</NavLink>
    </div>
  );
}
