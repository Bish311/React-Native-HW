# CampusStore

A mobile browsing app for campus essentials: stationery, snacks, study gear, bottles and room essentials. Built with Expo SDK 58, Expo Router and TypeScript.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator.

## Checks

```bash
npm test
npx tsc --noEmit
npx expo lint
```

`npx tsc --noEmit` needs `expo-env.d.ts`, which `npx expo start` generates on first run.

## Milestones

### Assignment 1 — Static home shell

- Home screen with a `SafeAreaView`, an indigo campus header (app name, tagline "Ready for your next class", and a location row built with `flexDirection: 'row'`).
- Search bar with an uncontrolled `TextInput` and an accessible label.
- `ScrollView` with the "Shop by Category" section and introductory text.
- All styles in `StyleSheet.create`; every string sits inside `Text`.
- Explore tab kept as a simple placeholder screen.
- Jest tests for the Home and Explore content.

### Assignment 2 — Search and category grid

- Controlled search: the `TextInput` is bound to `searchQuery` state through `value` and `onChangeText`.
- Clear button: a "✕" control appears only while the input is not empty and resets it.
- Preview: "Searching for: ..." shows the trimmed query, and stays hidden for blank or whitespace-only input.
- Data-driven grid: typed `categories` render as `CategoryCard`s in a wrapping three-column row; tapping one shows an alert with its name.

### Assignment 3 — Stack navigation and category route

- Root `Stack` in `src/app/_layout.tsx` holds the `(tabs)` group (Home, Explore) and the `category/[id]` screen.
- Tapping a category card pushes `/category/[id]` with the category id.
- The category screen reads the id with `useLocalSearchParams`, sets the header title, and shows the category name.
- An unknown id shows "Category not found" with a "Back to Home" button that calls `router.replace('/')`.

### Assignment 4 — Product cards

- Typed `products` catalog in `src/data/products.ts`, each linked to a category by `categoryId`.
- `formatPrice` in `src/utils/format.ts` renders whole rupees with Indian digit grouping, such as "₹1,299".
- `ProductCard` shows image, name (capped at two lines), quantity, price and an ADD button.
- The category screen filters products by the route id and ADD shows an alert with the product name.

## Structure

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    app-tabs.tsx
    app-tabs.web.tsx
    animated-icon.tsx
__tests__/
  home.test.tsx
```
