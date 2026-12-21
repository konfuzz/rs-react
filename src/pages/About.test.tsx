import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, it, expect } from 'vitest';
import { About } from './About';

describe('About', () => {
  it('renders page content and links', () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'konfuzz' })).toHaveAttribute(
      'href',
      'https://github.com/konfuzz',
    );

    expect(screen.getByRole('link', { name: 'React course at RS School' })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});
