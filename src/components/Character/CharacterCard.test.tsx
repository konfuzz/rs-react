import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { CharacterCard } from './CharacterCard';
import type { Character } from '../../types/types';

const character = {
  id: 1,
  name: 'Rick Sanchez',
  image: 'https://example.com/rick.png',
} as Character;

function renderCard(search = '') {
  return render(
    <MemoryRouter initialEntries={[`/${search}`]}>
      <CharacterCard character={character} />
    </MemoryRouter>,
  );
}

describe('CharacterCard', () => {
  it('renders character information', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('src', character.image);
  });

  it('renders Show link with character id and current search params', () => {
    renderCard('?page=2&search=Rick');

    expect(screen.getByRole('link', { name: 'Show' })).toHaveAttribute(
      'href',
      '/1?page=2&search=Rick',
    );
  });
});
