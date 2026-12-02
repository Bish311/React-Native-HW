import { StyleSheet, Text, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, type Palette } from '@/constants/theme';

export default function ExploreScreen() {
  const styles = createStyles(Colors[useColorScheme() === 'dark' ? 'dark' : 'light']);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Explore</Text>
      <Text style={styles.body}>Campus picks and new arrivals land here soon.</Text>
    </SafeAreaView>
  );
}

function createStyles(palette: Palette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      backgroundColor: palette.background,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: palette.text,
    },
    body: {
      marginTop: 8,
      fontSize: 16,
      color: palette.textSecondary,
    },
  });
}
