import { fireEvent, render, screen } from '@testing-library/react-native';
import { Alert } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ExploreScreen from '@/app/explore';
import HomeScreen from '@/app/index';
import { categories } from '@/data/categories';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 320, height: 640 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

function renderScreen(element: React.ReactElement) {
  return render(<SafeAreaProvider initialMetrics={initialMetrics}>{element}</SafeAreaProvider>);
}

describe('HomeScreen', () => {
  it('renders header, location and category heading', async () => {
    await renderScreen(<HomeScreen />);
    expect(screen.getByText('CampusStore')).toBeTruthy();
    expect(screen.getByText('Ready for your next class')).toBeTruthy();
    expect(screen.getByText('North Hostel Block, Campus Gate 2')).toBeTruthy();
    expect(screen.getByText('Shop by Category')).toBeTruthy();
  });

  it('renders an accessible search input', async () => {
    await renderScreen(<HomeScreen />);
    const input = screen.getByPlaceholderText('Search notebooks, pens, snacks, bottles...');
    expect(input.props.accessibilityLabel).toBe('Search campus essentials');
  });

  it('shows clear button and preview only for non-empty input', async () => {
    await renderScreen(<HomeScreen />);
    const input = screen.getByLabelText('Search campus essentials');
    await fireEvent.changeText(input, 'pens');
    expect(screen.getByText('Searching for: pens')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Clear search'));
    expect(input.props.value).toBe('');
    expect(screen.queryByText(/Searching for/)).toBeNull();
  });

  it('whitespace-only query shows no preview', async () => {
    await renderScreen(<HomeScreen />);
    await fireEvent.changeText(screen.getByLabelText('Search campus essentials'), '   ');
    expect(screen.queryByText(/Searching for/)).toBeNull();
  });

  it('renders one card per category', async () => {
    await renderScreen(<HomeScreen />);
    for (const category of categories) {
      expect(screen.getByText(category.name)).toBeTruthy();
    }
  });

  it('tapping a card alerts its name', async () => {
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    await renderScreen(<HomeScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Browse Snacks' }));
    expect(alertSpy).toHaveBeenCalledWith('Snacks', 'Category pages arrive in the next update.');
  });
});

describe('ExploreScreen', () => {
  it('renders the title', async () => {
    await renderScreen(<ExploreScreen />);
    expect(screen.getByText('Explore')).toBeTruthy();
  });
});
