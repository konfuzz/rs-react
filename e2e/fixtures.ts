export const rick = {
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

export const morty = {
  ...rick,
  id: 2,
  name: 'Morty Smith',
  gender: 'Male',
};

export function charactersResponse(results: (typeof rick)[], page = 1) {
  return {
    info: {
      count: 2,
      pages: 2,
      next: page === 1 ? 'next' : null,
      prev: page === 2 ? 'prev' : null,
    },
    results,
  };
}
