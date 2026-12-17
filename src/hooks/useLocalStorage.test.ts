import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('uses the initial value and persists updates', () => {
    const { result } = renderHook(() => useLocalStorage('key', 1));

    expect(result.current[0]).toBe(1);

    act(() => {
      result.current[1](2);
    });

    expect(result.current[0]).toBe(2);
    expect(localStorage.getItem('key')).toBe('2');
  });

  it('reads an existing value and falls back on invalid JSON', () => {
    localStorage.setItem('key', JSON.stringify({ a: 1 }));
    const first = renderHook(() => useLocalStorage('key', { a: 0 }));
    expect(first.result.current[0]).toEqual({ a: 1 });
    first.unmount();

    localStorage.setItem('key', '{invalid');
    const second = renderHook(() => useLocalStorage('key', 'fallback'));
    expect(second.result.current[0]).toBe('fallback');
  });
});
