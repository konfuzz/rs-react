import { useParams } from 'react-router';

export function Character() {
  let { id } = useParams();
  return <h1>Character {id}</h1>;
}
