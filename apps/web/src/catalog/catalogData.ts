import type { ProductModel } from '../product3d';

export type CatalogCategory = 'Audio' | 'Phones' | 'Wearables' | 'Accessories';
export type CatalogProduct = {
  id: string;
  name: string;
  category: CatalogCategory;
  price: number;
  tag: string;
  tone: 'headphones' | 'phone' | 'watch' | 'speaker' | 'tablet' | 'charger';
  model?: ProductModel;
};

export const CATALOG_CATEGORIES: CatalogCategory[] = ['Audio', 'Phones', 'Wearables', 'Accessories'];
export const CATALOG_PRODUCTS: CatalogProduct[] = [
  { id: '01', name: 'Aural Studio', category: 'Audio', price: 349, tag: 'Sound, refined', tone: 'headphones', model: 'headphones' },
  { id: '02', name: 'Arc Phone', category: 'Phones', price: 899, tag: 'Everyday, elevated', tone: 'phone', model: 'phone' },
  { id: '03', name: 'Tempo Watch', category: 'Wearables', price: 429, tag: 'Time in your hands', tone: 'watch', model: 'watch' },
  { id: '04', name: 'Form Speaker', category: 'Audio', price: 199, tag: 'Room-filling clarity', tone: 'speaker' },
  { id: '05', name: 'Arc Tablet', category: 'Phones', price: 1099, tag: 'Space to create', tone: 'tablet' },
  { id: '06', name: 'Current Charger', category: 'Accessories', price: 129, tag: 'Power, simplified', tone: 'charger' },
];
export type CatalogSort = 'featured' | 'price-low' | 'price-high' | 'name';

export function filterCatalogProducts(products: CatalogProduct[], search: string, category: CatalogCategory | 'All', sort: CatalogSort): CatalogProduct[] {
  const query = search.trim().toLocaleLowerCase();
  const filtered = products.filter((product) => {
    const matchesSearch = !query || [product.name, product.category, product.tag].some((value) => value.toLocaleLowerCase().includes(query));
    return matchesSearch && (category === 'All' || product.category === category);
  });
  return [...filtered].sort((a, b) => {
    if (sort === 'price-low') return a.price - b.price;
    if (sort === 'price-high') return b.price - a.price;
    if (sort === 'name') return a.name.localeCompare(b.name);
    return a.id.localeCompare(b.id);
  });
}
