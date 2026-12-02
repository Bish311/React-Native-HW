import { categories } from '@/data/categories';

describe('categories', () => {
  it('categories have unique ids and at least 4 entries', () => {
    expect(categories.length).toBeGreaterThanOrEqual(4);
    expect(new Set(categories.map((category) => category.id)).size).toBe(categories.length);
  });
});
