import { Image, Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';

import { Colors, type Palette } from '@/constants/theme';
import type { Product } from '@/data/products';
import { formatPrice } from '@/utils/format';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const palette = Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const styles = createStyles(palette);

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <Pressable
          style={styles.button}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          onPress={() => onAdd(product)}>
          <Text style={styles.buttonText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(palette: Palette) {
  return StyleSheet.create({
    card: {
      flex: 1,
      padding: 8,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: palette.border,
      backgroundColor: palette.backgroundElement,
      gap: 6,
    },
    image: {
      width: '100%',
      aspectRatio: 1,
      borderRadius: 8,
    },
    name: {
      fontSize: 14,
      fontWeight: '600',
      color: palette.text,
    },
    quantity: {
      fontSize: 13,
      color: palette.textSecondary,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    price: {
      fontSize: 15,
      fontWeight: '700',
      color: palette.text,
    },
    button: {
      minHeight: 44,
      paddingHorizontal: 16,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.accent,
    },
    buttonText: {
      fontSize: 13,
      fontWeight: '700',
      color: palette.accentText,
    },
  });
}
