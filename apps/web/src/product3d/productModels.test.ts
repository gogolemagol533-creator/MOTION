import { describe, expect, it } from 'vitest';
import { getProductModelLabel, PRODUCT_MODEL_LABELS, createProductModel } from './productModels';

describe('3D product model registry', () => {
  it('provides an accessible label for every supported product model', () => {
    expect(Object.keys(PRODUCT_MODEL_LABELS)).toEqual(['headphones', 'phone', 'watch']);
    expect(getProductModelLabel('headphones')).toMatch(/headphones/i);
    expect(getProductModelLabel('phone')).toMatch(/smartphone/i);
    expect(getProductModelLabel('watch')).toMatch(/smartwatch/i);
  });

  it('creates an independent Three.js scene group for each model', () => {
    for (const model of Object.keys(PRODUCT_MODEL_LABELS) as Array<keyof typeof PRODUCT_MODEL_LABELS>) {
      const group = createProductModel(model);
      expect(group.isGroup).toBe(true);
      expect(group.children.length).toBeGreaterThan(0);
    }
  });
});
