import { Image, Pressable, StyleSheet, Text, useColorScheme } from 'react-native';

import { Colors, type Palette } from '@/constants/theme';
import type { Category } from '@/data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  const palette = Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const styles = createStyles(palette);

  return (
    <Pressable
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      onPress={() => onPress(category)}>
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

function createStyles(palette: Palette) {
  return StyleSheet.create({
    card: {
      padding: 8,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: palette.border,
      backgroundColor: palette.backgroundElement,
      gap: 8,
    },
    image: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: 8,
    },
    name: {
      fontSize: 13,
      fontWeight: '600',
      textAlign: 'center',
      color: palette.text,
    },
  });
}
