import { categories } from '@/data/categories';
import { products } from '@/data/products';

describe('categories', () => {
  it('categories have unique ids and at least 4 entries', () => {
    expect(categories.length).toBeGreaterThanOrEqual(4);
    expect(new Set(categories.map((category) => category.id)).size).toBe(categories.length);
  });
});

describe('products', () => {
  it('every product links to a real category', () => {
    for (const product of products) {
      expect(categories.find((category) => category.id === product.categoryId)).toBeDefined();
    }
  });

  it('catalog has at least 8 products and at least 2 in each of 4 categories', () => {
    expect(products.length).toBeGreaterThanOrEqual(8);
    let wellStocked = 0;
    for (const category of categories) {
      let count = 0;
      for (const product of products) {
        if (product.categoryId === category.id) count += 1;
      }
      if (count >= 2) wellStocked += 1;
    }
    expect(wellStocked).toBeGreaterThanOrEqual(4);
  });

  it('product ids are unique', () => {
    expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
  });

  it('prices are positive integers', () => {
    for (const product of products) {
      expect(Number.isInteger(product.price) && product.price > 0).toBe(true);
    }
  });
});
