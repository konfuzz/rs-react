import { describe, expect, it } from 'vitest';
import type { SavedLocation } from '../types';
import { savedLocationsReducer } from './savedLocationsReducer';

const weather = { tempC: 5, code: 3, fetchedAt: 1 };

function makeLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
  return {
    id: '1',
    name: 'Moscow',
    latitude: 55.75,
    longitude: 37.62,
    units: 'metric',
    status: 'idle',
    ...overrides,
  };
}

describe('savedLocationsReducer', () => {
  it('adds, updates an existing location, and removes a location', () => {
    const payload = {
      id: '1',
      name: 'Moscow',
      latitude: 55.75,
      longitude: 37.62,
      units: 'imperial' as const,
      weather,
    };

    const added = savedLocationsReducer([], { type: 'ADD_LOCATION', payload });
    expect(added).toEqual([{ ...payload, status: 'idle', error: undefined }]);

    const updated = savedLocationsReducer([makeLocation({ error: 'failed' })], {
      type: 'ADD_LOCATION',
      payload,
    });
    expect(updated).toHaveLength(1);
    expect(updated[0]).toMatchObject({ units: 'imperial', status: 'idle' });
    expect(updated[0].error).toBeUndefined();

    expect(savedLocationsReducer(added, { type: 'REMOVE_LOCATION', payload: { id: '1' } })).toEqual(
      [],
    );
  });

  it('handles the refetch lifecycle', () => {
    const start = savedLocationsReducer([makeLocation({ status: 'error', error: 'failed' })], {
      type: 'REFETCH_START',
      payload: { id: '1' },
    });
    expect(start[0]).toMatchObject({ status: 'loading' });
    expect(start[0].error).toBeUndefined();

    const success = savedLocationsReducer(start, {
      type: 'REFETCH_SUCCESS',
      payload: { id: '1', weather },
    });
    expect(success[0]).toMatchObject({ status: 'success', weather });
    expect(success[0].error).toBeUndefined();

    const error = savedLocationsReducer(success, {
      type: 'REFETCH_ERROR',
      payload: { id: '1', error: 'Network failed' },
    });
    expect(error[0]).toMatchObject({ status: 'error', error: 'Network failed' });
  });
});
