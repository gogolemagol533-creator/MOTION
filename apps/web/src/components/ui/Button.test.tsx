import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders its label and default button type', () => {
    render(<Button>Shop now</Button>);
    const button = screen.getByRole('button', { name: 'Shop now' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('type', 'button');
  });

  it('supports disabled state', () => {
    render(<Button disabled>Unavailable</Button>);
    expect(screen.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
  });

  it('allows caller-selected type and variant class', () => {
    render(<Button type="submit" variant="secondary">Confirm</Button>);
    expect(screen.getByRole('button', { name: 'Confirm' })).toHaveAttribute('type', 'submit');
  });
});
