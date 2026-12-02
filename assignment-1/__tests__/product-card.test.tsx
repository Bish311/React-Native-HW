import { fireEvent, render, screen } from '@testing-library/react-native';

import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

describe('ProductCard', () => {
  it('shows name, quantity, rupee price and calls onAdd', async () => {
    const onAdd = jest.fn();
    await render(<ProductCard product={products[0]} onAdd={onAdd} />);
    expect(screen.getByText('A5 Ruled Notebook, 200 Pages')).toBeTruthy();
    expect(screen.getByText('1 pc')).toBeTruthy();
    expect(screen.getByText('₹60')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Add A5 Ruled Notebook, 200 Pages' }));
    expect(onAdd).toHaveBeenCalledWith(products[0]);
  });

  it('name is capped at two lines', async () => {
    await render(<ProductCard product={products[0]} onAdd={jest.fn()} />);
    expect(screen.getByText(products[0].name).props.numberOfLines).toBe(2);
  });
});
