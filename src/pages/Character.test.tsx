import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route, Outlet } from 'react-router';
import { describe, it, expect, vi } from 'vitest';
import { Character } from './Character';
import { getCharacter } from '../api/fetch';
import type { Character as CharacterType } from '../types/types';

vi.mock('../api/fetch', () => ({
  getCharacter: vi.fn(),
}));

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  image: 'https://example.com/rick.png',
  status: 'Alive',
  species: 'Human',
  type: '',
  origin: { name: 'Earth' },
  location: { name: 'Citadel of Ricks' },
} as CharacterType;

describe('Character', () => {
  it('renders character details', async () => {
    vi.mocked(getCharacter).mockResolvedValue(mockCharacter);

    render(
      <MemoryRouter initialEntries={['/1']}>
        <Routes>
          <Route path="/" element={<Outlet context={{ handleClose: vi.fn() }} />}>
            <Route path=":id" element={<Character />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText('Status: Alive')).toBeInTheDocument();
    expect(screen.getByText('Species: Human')).toBeInTheDocument();
    expect(screen.getByText('Type: —')).toBeInTheDocument();
    expect(screen.getByText('Origin: Earth')).toBeInTheDocument();
    expect(screen.getByText('Location: Citadel of Ricks')).toBeInTheDocument();
  });
});
