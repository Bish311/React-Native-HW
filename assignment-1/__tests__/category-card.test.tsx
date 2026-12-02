import { fireEvent, render, screen } from '@testing-library/react-native';

import CategoryCard from '@/components/CategoryCard';
import { categories } from '@/data/categories';

describe('CategoryCard', () => {
  it('renders name and calls onPress with its category', async () => {
    const onPress = jest.fn();
    await render(<CategoryCard category={categories[0]} onPress={onPress} />);
    expect(screen.getByText('Stationery')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Browse Stationery' }));
    expect(onPress).toHaveBeenCalledWith(categories[0]);
  });
});
