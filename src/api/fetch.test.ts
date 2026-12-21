import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getChars } from './fetch';
import { isCharactersResponse } from '../types/guards';

vi.mock('../types/guards', () => ({
  isCharactersResponse: vi.fn(),
}));

describe('getChars', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('returns data on successful response', async () => {
    const data = { info: {}, results: [] };

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(data),
      }),
    );

    vi.mocked(isCharactersResponse).mockReturnValue(true);

    const result = await getChars(1, new AbortController().signal);

    expect(result).toEqual({ ok: true, data });
  });

  it('returns notFound on 404 response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        json: vi.fn().mockResolvedValue({}),
      }),
    );

    const result = await getChars(1, new AbortController().signal);

    expect(result).toEqual({
      ok: false,
      error: 'Nothing found',
      notFound: true,
    });
  });

  it('returns notFound when API response contains error', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: vi.fn().mockResolvedValue({ error: 'Not found' }),
      }),
    );

    const result = await getChars(1, new AbortController().signal);

    expect(result).toEqual({
      ok: false,
      error: 'Nothing found',
      notFound: true,
    });
  });

  it('returns server error on unsuccessful response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: vi.fn().mockResolvedValue({}),
      }),
    );

    const result = await getChars(1, new AbortController().signal);

    expect(result).toEqual({
      ok: false,
      error: 'Server error: 500',
    });
  });

  it('returns wrong API response when validation fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue({}),
      }),
    );

    vi.mocked(isCharactersResponse).mockReturnValue(false);

    const result = await getChars(1, new AbortController().signal);

    expect(result).toEqual({
      ok: false,
      error: 'Wrong API response',
    });
  });

  it('returns null when request is aborted', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('Aborted', 'AbortError')));

    const result = await getChars(1, new AbortController().signal);

    expect(result).toBeNull();
  });

  it('returns error on network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')));

    const result = await getChars(1, new AbortController().signal);

    expect(result).toEqual({
      ok: false,
      error: 'Failed to fetch characters',
    });
  });
});
