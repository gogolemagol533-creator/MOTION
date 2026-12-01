import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Container } from './Container';

describe('Container', () => {
  it('renders children and forwards semantic attributes', () => {
    render(<Container data-testid="layout-container" aria-label="Main content">Content</Container>);
    expect(screen.getByTestId('layout-container')).toHaveTextContent('Content');
    expect(screen.getByTestId('layout-container')).toHaveAttribute('aria-label', 'Main content');
  });

  it('supports narrow layout and custom classes', () => {
    render(<Container narrow className="custom-layout">Narrow content</Container>);
    const container = screen.getByText('Narrow content');
    expect(container.className).toContain('custom-layout');
    expect(container.className).not.toBe('');
  });
});
