import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ProductViewer } from './ProductViewer';

afterEach(() => cleanup());

describe('ProductViewer', () => {
  it('provides an accessible visual fallback when WebGL is unavailable', () => {
    render(<ProductViewer model="phone" />);
    expect(screen.getByRole('group', { name: /Arc Phone smartphone 3D viewer/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Arc Phone smartphone visual preview/i })).toBeInTheDocument();
    expect(screen.getByText('3D preview unavailable')).toBeInTheDocument();
  });

  it('keeps the reset control disabled while the fallback is active', () => {
    render(<ProductViewer model="watch" />);
    expect(screen.getByRole('button', { name: 'Reset view' })).toBeDisabled();
  });
});
