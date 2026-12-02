import { type Href } from 'expo-router';
import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { Pressable, PressableProps, StyleSheet, Text, useColorScheme, View } from 'react-native';

import { Colors, MaxContentWidth, Spacing, type Palette } from '@/constants/theme';

function usePalette() {
  return Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
}

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href={'/' as Href} asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  const styles = createStyles(usePalette());
  return (
    <Pressable {...(props as PressableProps)} style={({ pressed }) => pressed && styles.pressed}>
      <View style={[styles.tabButtonView, isFocused && styles.tabButtonFocused]}>
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>{children}</Text>
      </View>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const styles = createStyles(usePalette());
  return (
    <View {...props} style={styles.tabListContainer}>
      <View style={styles.innerContainer}>{props.children}</View>
    </View>
  );
}

function createStyles(palette: Palette) {
  return StyleSheet.create({
    tabListContainer: {
      width: '100%',
      paddingVertical: Spacing.two,
      paddingHorizontal: Spacing.three,
      alignItems: 'center',
      borderTopWidth: 1,
      borderTopColor: palette.border,
      backgroundColor: palette.backgroundElement,
    },
    innerContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: Spacing.two,
      width: '100%',
      maxWidth: MaxContentWidth,
    },
    pressed: {
      opacity: 0.7,
    },
    tabButtonView: {
      paddingVertical: Spacing.two,
      paddingHorizontal: Spacing.three,
      borderRadius: Spacing.three,
    },
    tabButtonFocused: {
      backgroundColor: palette.accent,
    },
    tabLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: palette.textSecondary,
    },
    tabLabelFocused: {
      color: palette.accentText,
    },
  });
}
