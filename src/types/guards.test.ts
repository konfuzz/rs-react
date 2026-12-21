import { describe, it, expect } from 'vitest';
import { isCharactersResponse } from './guards';

const validCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: 'https://example.com/earth' },
  location: { name: 'Citadel', url: 'https://example.com/citadel' },
  image: 'https://example.com/rick.png',
  episode: ['https://example.com/episode/1'],
  url: 'https://example.com/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

const validResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [validCharacter],
};

describe('isCharactersResponse', () => {
  it('returns true for a valid response', () => {
    expect(isCharactersResponse(validResponse)).toBe(true);
  });

  it('returns true for an empty results array', () => {
    expect(
      isCharactersResponse({
        ...validResponse,
        results: [],
      }),
    ).toBe(true);
  });

  it('returns false for invalid top-level data', () => {
    expect(isCharactersResponse(null)).toBe(false);
    expect(isCharactersResponse([])).toBe(false);
    expect(isCharactersResponse('invalid')).toBe(false);
  });

  it('returns false when info is invalid', () => {
    expect(
      isCharactersResponse({
        ...validResponse,
        info: { ...validResponse.info, count: '1' },
      }),
    ).toBe(false);
  });

  it('returns false when a character is invalid', () => {
    expect(
      isCharactersResponse({
        ...validResponse,
        results: [{ ...validCharacter, status: 'Unknown status' }],
      }),
    ).toBe(false);
  });

  it('returns false when nested character data is invalid', () => {
    expect(
      isCharactersResponse({
        ...validResponse,
        results: [{ ...validCharacter, origin: { name: 'Earth' } }],
      }),
    ).toBe(false);
  });
});
