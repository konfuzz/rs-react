import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('does not render when totalPages is 1 or less', () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} onPageChange={vi.fn()} />,
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders current page and total pages', () => {
    render(<Pagination currentPage={2} totalPages={5} onPageChange={vi.fn()} />);

    expect(screen.getByLabelText('Page')).toHaveValue('2');
    expect(screen.getByText('of 5')).toBeInTheDocument();
  });

  it('calls onPageChange when clicking previous and next', () => {
    const onPageChange = vi.fn();

    render(<Pagination currentPage={2} totalPages={5} onPageChange={onPageChange} />);

    const buttons = screen.getAllByRole('button');

    fireEvent.click(buttons[0]);
    expect(onPageChange).toHaveBeenCalledWith(1);

    fireEvent.click(buttons[1]);
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('calls onPageChange when selecting another page', () => {
    const onPageChange = vi.fn();

    render(<Pagination currentPage={2} totalPages={5} onPageChange={onPageChange} />);

    fireEvent.change(screen.getByLabelText('Page'), {
      target: { value: '4' },
    });

    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it('disables previous and next buttons on boundary pages', () => {
    const { rerender } = render(
      <Pagination currentPage={1} totalPages={5} onPageChange={vi.fn()} />,
    );

    let buttons = screen.getAllByRole('button');

    expect(buttons[0]).toBeDisabled();
    expect(buttons[1]).not.toBeDisabled();

    rerender(<Pagination currentPage={5} totalPages={5} onPageChange={vi.fn()} />);

    buttons = screen.getAllByRole('button');

    expect(buttons[0]).not.toBeDisabled();
    expect(buttons[1]).toBeDisabled();
  });
});
