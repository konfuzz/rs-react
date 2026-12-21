import { useEffect, useState } from 'react';
import { Navigate, useOutletContext, useParams } from 'react-router';
import { getCharacter } from '../api/fetch';
import type { Character as CharacterType } from '../types/types';

interface OutletContext {
  handleClose: () => void;
}

type CharacterResult = {
  id: string;
  character: CharacterType | null;
};

export function Character() {
  const { id } = useParams();
  const { handleClose } = useOutletContext<OutletContext>();

  const [result, setResult] = useState<CharacterResult | null>(null);

  const isValidId = id !== undefined && /^\d+$/.test(id);

  useEffect(() => {
    if (!isValidId || !id) return;

    const controller = new AbortController();

    getCharacter(Number(id), controller.signal).then((character) => {
      if (!controller.signal.aborted) {
        setResult({ id, character });
      }
    });

    return () => controller.abort();
  }, [id, isValidId]);

  if (!isValidId) return <Navigate to="/not-found" replace />;

  if (!result || result.id !== id) {
    return <output>Loading...</output>;
  }

  if (!result.character) {
    return <Navigate to="/not-found" replace />;
  }

  const character = result.character;

  return (
    <div className="outlet">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Type: {character.type === '' ? '—' : character.type}</p>
      <p>Origin: {character.origin.name}</p>
      <p>Location: {character.location.name}</p>
      <button onClick={handleClose}>Close</button>
    </div>
  );
}
