import { describe, expect, it } from 'vitest';
import { CATALOG_PRODUCTS, filterCatalogProducts } from './catalogData';

describe('product catalog data', () => {
  it('contains unique product IDs and positive prices', () => {
    expect(new Set(CATALOG_PRODUCTS.map((product) => product.id)).size).toBe(CATALOG_PRODUCTS.length);
    expect(CATALOG_PRODUCTS.every((product) => product.price > 0)).toBe(true);
  });
  it('filters by category and case-insensitive search', () => {
    expect(filterCatalogProducts(CATALOG_PRODUCTS, '', 'Audio', 'featured').map((p) => p.name)).toEqual(['Aural Studio', 'Form Speaker']);
    expect(filterCatalogProducts(CATALOG_PRODUCTS, 'TIME', 'All', 'featured').map((p) => p.name)).toEqual(['Tempo Watch']);
  });
  it('sorts by price and name without mutating source data', () => {
    expect(filterCatalogProducts(CATALOG_PRODUCTS, '', 'All', 'price-low')[0].name).toBe('Current Charger');
    expect(filterCatalogProducts(CATALOG_PRODUCTS, '', 'All', 'price-high')[0].name).toBe('Arc Tablet');
    expect(filterCatalogProducts(CATALOG_PRODUCTS, '', 'All', 'name')[0].name).toBe('Arc Phone');
    expect(CATALOG_PRODUCTS[0].name).toBe('Aural Studio');
  });
  it('returns an empty result for unmatched searches', () => {
    expect(filterCatalogProducts(CATALOG_PRODUCTS, 'not-a-product', 'All', 'featured')).toEqual([]);
  });
});
