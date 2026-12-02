import { type Href, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, MaxContentWidth, type Palette } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const palette = Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const styles = createStyles(palette);
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.content}>
        {category ? (
          <>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.body}>Products coming next</Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Category not found</Text>
            <Pressable
              style={styles.button}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
              onPress={() => router.replace('/' as Href)}>
              <Text style={styles.buttonText}>Back to Home</Text>
            </Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

function createStyles(palette: Palette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: palette.background,
    },
    content: {
      width: '100%',
      maxWidth: MaxContentWidth,
      alignSelf: 'center',
      padding: 16,
      gap: 12,
    },
    title: {
      fontSize: 22,
      fontWeight: '700',
      color: palette.text,
    },
    body: {
      fontSize: 15,
      color: palette.textSecondary,
    },
    button: {
      alignSelf: 'flex-start',
      minHeight: 48,
      paddingHorizontal: 20,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.accent,
    },
    buttonText: {
      fontSize: 15,
      fontWeight: '700',
      color: palette.accentText,
    },
  });
}
