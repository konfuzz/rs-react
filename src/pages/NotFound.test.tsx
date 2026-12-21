import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { NotFound } from './NotFound';

describe('NotFound', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders not found message', () => {
    render(<NotFound />);

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(screen.getByText(/The link might be broken/)).toBeInTheDocument();
  });

  it('navigates back when Back button is clicked', () => {
    const back = vi.spyOn(window.history, 'back');

    render(<NotFound />);

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));

    expect(back).toHaveBeenCalledOnce();
  });
});
