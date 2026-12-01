import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Foundation app', () => {
  it('renders the MOTION foundation landing content', () => {
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Technology.In motion.');
    expect(screen.getByText('FOUNDATION SYSTEM INITIALIZED')).toBeInTheDocument();
  });
});
