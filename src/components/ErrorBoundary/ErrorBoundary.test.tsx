import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';
import { TestErrorButton } from '../TestErrorButton';

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('catches errors from TestErrorButton and renders fallback', async () => {
    const user = userEvent.setup();

    render(
      <ErrorBoundary>
        <TestErrorButton />
      </ErrorBoundary>,
    );

    await user.click(screen.getByRole('button', { name: 'Simulate Error' }));

    expect(screen.getByRole('heading', { name: 'Simulated error' })).toBeInTheDocument();
    expect(console.error).toHaveBeenCalledWith(
      'Logged Error:',
      expect.any(Error),
      expect.anything(),
    );
  });
});
