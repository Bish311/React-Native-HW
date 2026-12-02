import { type Href, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Colors, MaxContentWidth, type Palette } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import { formatItemCount } from '@/utils/format';

export default function CategoryScreen() {
  const palette = Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const styles = createStyles(palette);
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    if (Platform.OS === 'web') {
      globalThis.alert(`${product.name}: Cart is coming soon.`);
      return;
    }
    Alert.alert(product.name, 'Cart is coming soon.');
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.content}>
        {category ? (
          <FlatList
            data={categoryProducts}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.cell}>
                <ProductCard product={item} onAdd={handleAdd} />
              </View>
            )}
            ListHeaderComponent={
              <View style={styles.header}>
                <Text style={styles.title}>{category.name}</Text>
                <Text style={styles.count}>{formatItemCount(categoryProducts.length)}</Text>
              </View>
            }
            ListEmptyComponent={<Text style={styles.empty}>No products in {category.name} yet</Text>}
          />
        ) : (
          <>
            <Text style={styles.title} accessibilityRole="header">
              Category not found
            </Text>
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
      flex: 1,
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
    list: {
      gap: 12,
    },
    row: {
      justifyContent: 'space-between',
    },
    header: {
      gap: 4,
    },
    count: {
      fontSize: 14,
      color: palette.textSecondary,
    },
    empty: {
      fontSize: 15,
      color: palette.textSecondary,
    },
    cell: {
      width: '48%',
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
