export const Colors = {
  light: {
    text: '#15181D',
    textSecondary: '#545B66',
    background: '#F2F3F5',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E3E6EB',
    border: '#D9DCE1',
    header: '#1B3358',
    headerText: '#FFFFFF',
    headerMuted: '#C3D0E2',
    accent: '#F5A524',
    accentText: '#1A1300',
  },
  dark: {
    text: '#EEF1F5',
    textSecondary: '#A0A8B5',
    background: '#0E1116',
    backgroundElement: '#171B22',
    backgroundSelected: '#262C36',
    border: '#262C36',
    header: '#13233A',
    headerText: '#FFFFFF',
    headerMuted: '#B9C6D8',
    accent: '#F5A524',
    accentText: '#1A1300',
  },
} as const;

export type Palette = (typeof Colors)['light' | 'dark'];

export const Spacing = {
  one: 4,
  two: 8,
  three: 16,
  five: 32,
} as const;

export const MaxContentWidth = 800;
