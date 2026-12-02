import { fireEvent, render, screen } from '@testing-library/react-native';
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

  it('valid id shows name, title and placeholder', async () => {
    mockId = 'bottles';
    await renderScreen();
    expect(screen.getByText('title:Bottles')).toBeTruthy();
    expect(screen.getByText('Bottles')).toBeTruthy();
    expect(screen.getByText('Products coming next')).toBeTruthy();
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
});
