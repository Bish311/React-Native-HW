import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { Colors, MaxContentWidth, type Palette } from '@/constants/theme';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const palette = Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
  const styles = createStyles(palette);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  function handleCategoryPress(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <View style={styles.topRow}>
            <View style={styles.brandColumn}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <Text style={styles.badge}>CS</Text>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>Deliver to</Text>
            <Text style={styles.locationValue}>North Hostel Block, Campus Gate 2</Text>
          </View>

          <View style={styles.searchRow}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, pens, snacks, bottles..."
              placeholderTextColor={palette.textSecondary}
              accessibilityLabel="Search campus essentials"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable
                style={styles.clearButton}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setSearchQuery('')}>
                <Text style={styles.clearText}>✕</Text>
              </Pressable>
            )}
          </View>
          {trimmedQuery.length > 0 && (
            <Text style={styles.searchPreview}>{`Searching for: ${trimmedQuery}`}</Text>
          )}
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <View style={styles.accentBar} />
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionBody}>
            Browse stationery for lectures, snacks for late-night study sessions, and study gear for
            exam week. Pick up bottles to stay hydrated and room essentials for your hostel room.
          </Text>
          <View style={styles.grid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.gridItem}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(palette: Palette) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: palette.header,
    },
    header: {
      backgroundColor: palette.header,
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 20,
    },
    headerInner: {
      width: '100%',
      maxWidth: MaxContentWidth,
      alignSelf: 'center',
      gap: 16,
    },
    topRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 12,
    },
    brandColumn: {
      flex: 1,
    },
    appName: {
      fontSize: 26,
      fontWeight: '800',
      color: palette.headerText,
    },
    tagline: {
      fontSize: 14,
      color: palette.headerMuted,
      marginTop: 2,
    },
    badge: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: palette.accent,
      color: palette.accentText,
      fontSize: 16,
      fontWeight: '800',
      lineHeight: 44,
      textAlign: 'center',
      overflow: 'hidden',
    },
    locationRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'baseline',
      columnGap: 8,
    },
    locationLabel: {
      fontSize: 13,
      fontWeight: '600',
      color: palette.accent,
      textTransform: 'uppercase',
    },
    locationValue: {
      fontSize: 15,
      fontWeight: '600',
      color: palette.headerText,
    },
    searchRow: {
      justifyContent: 'center',
    },
    searchInput: {
      minHeight: 48,
      paddingRight: 48,
      paddingHorizontal: 14,
      borderRadius: 12,
      fontSize: 15,
      backgroundColor: palette.backgroundElement,
      color: palette.text,
    },
    clearButton: {
      position: 'absolute',
      right: 0,
      width: 48,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
    },
    clearText: {
      fontSize: 16,
      color: palette.textSecondary,
    },
    searchPreview: {
      fontSize: 14,
      color: palette.headerMuted,
    },
    scroll: {
      flex: 1,
      backgroundColor: palette.background,
    },
    scrollContent: {
      padding: 16,
      paddingBottom: 32,
    },
    section: {
      width: '100%',
      maxWidth: MaxContentWidth,
      alignSelf: 'center',
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: palette.border,
      backgroundColor: palette.backgroundElement,
    },
    accentBar: {
      width: 32,
      height: 4,
      borderRadius: 2,
      backgroundColor: palette.accent,
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: palette.text,
    },
    sectionBody: {
      fontSize: 15,
      lineHeight: 22,
      color: palette.textSecondary,
      marginTop: 8,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      rowGap: 12,
      marginTop: 16,
    },
    gridItem: {
      width: '33.33%',
      paddingHorizontal: 6,
    },
  });
}
