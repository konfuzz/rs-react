import { isCharactersResponse } from '../types/guards';
import type { CharactersResponse } from '../types/types';

const API_URL = 'https://rickandmortyapi.com/api/';

export type CharactersResult =
  | { ok: true; data: CharactersResponse }
  | { ok: false; error: string; notFound?: boolean };

export async function getChars(
  page: number,
  signal: AbortSignal,
  query?: string,
): Promise<CharactersResult | null> {
  const url = new URL('character', API_URL);
  url.searchParams.set('page', String(page));
  if (query) url.searchParams.set('name', query);

  try {
    const res = await fetch(url, { signal });
    const json = await res.json().catch(() => null);

    if (res.status === 404 || json?.error) {
      return { ok: false, error: 'Nothing found', notFound: true };
    }
    if (!res.ok) {
      return { ok: false, error: `Server error: ${res.status}` };
    }
    if (!isCharactersResponse(json)) {
      return { ok: false, error: 'Wrong API response' };
    }

    return { ok: true, data: json };
  } catch (err) {
    if (signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      return null;
    }
    return { ok: false, error: 'Failed to fetch characters' };
  }
}
