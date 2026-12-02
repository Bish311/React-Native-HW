import { formatItemCount, formatPrice } from '@/utils/format';

describe('formatPrice', () => {
  it('formats whole rupees with en-IN grouping', () => {
    expect(formatPrice(49)).toBe('₹49');
    expect(formatPrice(1299)).toBe('₹1,299');
  });
});

describe('formatItemCount', () => {
  it('pluralises', () => {
    expect(formatItemCount(1)).toBe('1 item');
    expect(formatItemCount(3)).toBe('3 items');
    expect(formatItemCount(0)).toBe('0 items');
  });
});
