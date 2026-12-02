import { fireEvent, render, screen } from '@testing-library/react-native';
import { Alert, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import CategoryScreen from '@/app/category/[id]';

const mockPush = jest.fn();
const mockReplace = jest.fn();
let mockId = 'stationery';
jest.mock('expo-router', () => {
  const { Text } = require('react-native');
  return {
    useRouter: () => ({ push: mockPush, replace: mockReplace }),
    useLocalSearchParams: () => ({ id: mockId }),
    Stack: {
      Screen: ({ options }: { options: { title: string } }) => <Text>{`title:${options.title}`}</Text>,
    },
  };
});

const initialMetrics = {
  frame: { x: 0, y: 0, width: 320, height: 640 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

function renderScreen() {
  return render(
    <SafeAreaProvider initialMetrics={initialMetrics}>
      <CategoryScreen />
    </SafeAreaProvider>,
  );
}

describe('CategoryScreen', () => {
  beforeEach(() => {
    mockReplace.mockClear();
  });

  it('valid id shows name and title', async () => {
    mockId = 'bottles';
    await renderScreen();
    expect(screen.getByText('title:Bottles')).toBeTruthy();
    expect(screen.getByText('Bottles')).toBeTruthy();
  });

  it('unknown id shows not-found without crashing', async () => {
    mockId = '999';
    await renderScreen();
    expect(screen.getByText('title:Category')).toBeTruthy();
    expect(screen.getByText('Category not found')).toBeTruthy();
  });

  it('not-found offers Back to Home', async () => {
    mockId = '999';
    await renderScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Back to Home' }));
    expect(mockReplace).toHaveBeenCalledWith('/');
  });

  it('shows only products of the selected category', async () => {
    mockId = 'bottles';
    await renderScreen();
    expect(screen.getByText('Steel Water Bottle')).toBeTruthy();
    expect(screen.getByText('Insulated Coffee Flask')).toBeTruthy();
    expect(screen.queryByText('Hanger Set')).toBeNull();
  });

  it('ADD alerts the product name', async () => {
    mockId = 'bottles';
    const spy = jest.spyOn(Alert, 'alert');
    await renderScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Add Steel Water Bottle' }));
    expect(spy).toHaveBeenCalledWith('Steel Water Bottle', 'Cart is coming soon.');
  });

  it('ADD uses a browser alert on web', async () => {
    mockId = 'bottles';
    jest.replaceProperty(Platform, 'OS', 'web');
    const webAlert = jest.fn();
    globalThis.alert = webAlert;
    await renderScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Add Steel Water Bottle' }));
    expect(webAlert).toHaveBeenCalledWith('Steel Water Bottle: Cart is coming soon.');
    jest.restoreAllMocks();
  });

  it('header shows title and plural count', async () => {
    mockId = 'study-gear';
    await renderScreen();
    expect(screen.getByText('3 items')).toBeTruthy();
  });

  it('valid empty category shows empty message, not not-found', async () => {
    mockId = 'sports-kit';
    await renderScreen();
    expect(screen.getByText('No products in Sports Kit yet')).toBeTruthy();
    expect(screen.queryByText('Category not found')).toBeNull();
  });

  it('unknown id still shows the distinct not-found view', async () => {
    mockId = '999';
    await renderScreen();
    expect(screen.getByText('Category not found')).toBeTruthy();
    expect(screen.queryByText(/No products in/)).toBeNull();
  });
});
