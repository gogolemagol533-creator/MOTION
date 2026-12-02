import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

afterEach(() => cleanup());

describe('MOTION homepage', () => {
  it('renders the hero, product collection and story sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Technology\s*in its element\./);
    expect(screen.getByRole('heading', { name: /objects of everyday wonder/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /less, but better chosen/i })).toBeInTheDocument();
    expect(screen.getAllByTestId('product-viewer')).toHaveLength(3);
    expect(screen.getAllByRole('article')).toHaveLength(6);
  });

  it('filters and searches the catalog and displays an empty state', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Audio' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    fireEvent.change(screen.getByRole('searchbox', { name: /search collection/i }), { target: { value: 'Tempo' } });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Tempo Watch' })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox', { name: /search collection/i }), { target: { value: 'unknown item' } });
    expect(screen.getByRole('status')).toHaveTextContent(/no objects found/i);
  });

  it('allows saving a product and adding an item to the bag', () => {
    render(<App />);
    const saveButton = screen.getByRole('button', { name: 'Save Aural Studio' });
    fireEvent.click(saveButton);
    expect(screen.getByRole('button', { name: 'Remove Aural Studio from saved' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getAllByRole('button', { name: /Add to bag/ })[0]);
    expect(screen.getByRole('button', { name: 'Shopping bag, 1 items' })).toBeInTheDocument();
  });
});
