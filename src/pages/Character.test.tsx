import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route, Outlet } from 'react-router';
import { describe, it, expect } from 'vitest';
import { Character } from './Character';
import type { Character as CharacterType } from '../types/types';

const mockCharacter = {
  id: 1,
  status: 'Alive',
  species: 'Human',
  type: '',
  origin: { name: 'Earth' },
  location: { name: 'Citadel of Ricks' },
} as CharacterType;

describe('Character', () => {
  it('renders character details', () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<Outlet context={mockCharacter} />}>
            <Route index element={<Character />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Status: Alive')).toBeInTheDocument();
    expect(screen.getByText('Species: Human')).toBeInTheDocument();
    expect(screen.getByText('Type: —')).toBeInTheDocument();
    expect(screen.getByText('Origin: Earth')).toBeInTheDocument();
    expect(screen.getByText('Location: Citadel of Ricks')).toBeInTheDocument();
  });
});
