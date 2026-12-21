import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Main } from './Main';
import { getChars } from '../api/fetch';
import type { CharactersResult } from '../api/fetch';

vi.mock('../api/fetch', () => ({
  getChars: vi.fn(),
}));

const mockData: CharactersResult = {
  ok: true,
  data: {
    info: { count: 1, pages: 2, next: 'next', prev: null },
    results: [
      {
        id: 1,
        name: 'Rick Sanchez',
        image: 'https://example.com/rick.png',
        status: 'Alive',
        species: '',
        type: '',
        gender: 'unknown',
        origin: { name: 'test', url: '' },
        location: { name: 'test', url: '' },
        episode: [],
        url: '',
        created: '',
      },
    ],
  },
};

const renderMain = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/" element={<Main />} />
      </Routes>
    </MemoryRouter>,
  );

describe('Main', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getChars).mockResolvedValue(mockData);
  });

  it('renders loading state', () => {
    vi.mocked(getChars).mockReturnValue(new Promise(() => {}));

    renderMain();

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders characters after loading', async () => {
    renderMain();

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });

  it('renders error message when request fails', async () => {
    vi.mocked(getChars).mockResolvedValue({
      ok: false,
      error: 'Server error',
    });

    renderMain();

    expect(await screen.findByRole('heading', { name: 'Server error' })).toBeInTheDocument();
  });

  it('renders empty state when no characters are found', async () => {
    vi.mocked(getChars).mockResolvedValue({
      ok: true,
      data: {
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
      },
    });

    renderMain();

    expect(await screen.findByRole('heading', { name: 'Nothing found' })).toBeInTheDocument();
  });

  it('requests the selected page when pagination changes', async () => {
    renderMain();

    await screen.findByRole('heading', { name: 'Rick Sanchez' });

    fireEvent.click(screen.getByRole('button', { name: '>' }));

    await waitFor(() => {
      expect(getChars).toHaveBeenLastCalledWith(2, expect.any(AbortSignal), '');
    });
  });
});
