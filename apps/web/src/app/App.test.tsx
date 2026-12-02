import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

describe('MOTION homepage', () => {\n  afterEach(() => cleanup());
  it('renders the hero, product collection and story sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Technologyin its element.');
    expect(screen.getByRole('heading', { name: /objects of everyday wonder/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /less, but better chosen/i })).toBeInTheDocument();
  });

  it('allows saving a product and adding an item to the bag', () => {
    render(<App />);
    const saveButton = screen.getAllByRole('button', { name: 'Save Aural Studio' })[0];
    fireEvent.click(saveButton);
    expect(screen.getByRole('button', { name: 'Remove Aural Studio from saved' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getAllByRole('button', { name: 'Add to bag' })[0]);
    expect(screen.getByRole('button', { name: 'Shopping bag, 1 items' })).toBeInTheDocument();
  });
});
