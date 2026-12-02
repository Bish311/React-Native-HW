import { formatPrice } from '@/utils/format';

describe('formatPrice', () => {
  it('formats whole rupees with en-IN grouping', () => {
    expect(formatPrice(49)).toBe('₹49');
    expect(formatPrice(1299)).toBe('₹1,299');
  });
});
