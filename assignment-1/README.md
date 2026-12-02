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

### Assignment 1 - Static home shell

- Home screen with a `SafeAreaView`, an indigo campus header (app name, tagline "Ready for your next class", and a location row built with `flexDirection: 'row'`).
- Search bar with an uncontrolled `TextInput` and an accessible label.
- `ScrollView` with the "Shop by Category" section and introductory text.
- All styles in `StyleSheet.create`; every string sits inside `Text`.
- Explore tab kept as a simple placeholder screen.
- Jest tests for the Home and Explore content.

### Assignment 2 - Search and category grid

- Controlled search: the `TextInput` is bound to `searchQuery` state through `value` and `onChangeText`.
- Clear button: a "✕" control appears only while the input is not empty and resets it.
- Preview: "Searching for: ..." shows the trimmed query, and stays hidden for blank or whitespace-only input.
- Data-driven grid: typed `categories` render as `CategoryCard`s in a wrapping three-column row; tapping one shows an alert with its name.

### Assignment 3 - Stack navigation and category route

- Root `Stack` in `src/app/_layout.tsx` holds the `(tabs)` group (Home, Explore) and the `category/[id]` screen.
- Tapping a category card pushes `/category/[id]` with the category id.
- The category screen reads the id with `useLocalSearchParams`, sets the header title, and shows the category name.
- An unknown id shows "Category not found" with a "Back to Home" button that calls `router.replace('/')`.

### Assignment 4 - Product cards

- Typed `products` catalog in `src/data/products.ts`, each linked to a category by `categoryId`.
- `formatPrice` in `src/utils/format.ts` renders whole rupees with Indian digit grouping, such as "₹1,299".
- `ProductCard` shows image, name (capped at two lines), quantity, price and an ADD button.
- The category screen filters products by the route id and ADD shows an alert with the product name.

### Assignment 5 - FlatList catalog

- The category screen lists products in a two-column `FlatList` with a header showing the category name and an item count ("1 item", "3 items").
- A valid category with no products (Sports Kit) shows "No products in Sports Kit yet".
- An unknown id keeps the separate "Category not found" view.
- Each card has a fixed width of 48%, so a single product stays half width.

## Navigation flow

```text
Root Stack
  (tabs): Home, Explore
    Home -> tap a category card -> category/[id]
  category/[id] -> Back -> Home
```

An unknown id on `category/[id]` shows "Category not found" with a "Back to Home" button.

## Folder structure

```text
assignment-1/
├── src/
│   ├── app/                       Expo Router routes
│   │   ├── _layout.tsx            Root Stack and theme
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx        Home and Explore tabs
│   │   │   ├── index.tsx          Home: header, search, category grid
│   │   │   └── explore.tsx        Explore placeholder
│   │   └── category/
│   │       └── [id].tsx           Category detail: FlatList, empty and not-found states
│   ├── components/
│   │   ├── CategoryCard.tsx       Reusable category tile
│   │   ├── ProductCard.tsx        Reusable product card with ADD
│   │   ├── app-tabs.tsx           Native tab bar
│   │   ├── app-tabs.web.tsx       Web tab bar
│   │   └── animated-icon.tsx      Splash overlay
│   ├── constants/
│   │   └── theme.ts               Light and dark palettes
│   ├── data/
│   │   ├── categories.ts          Category type and list
│   │   └── products.ts            Product type and catalog
│   └── utils/
│       └── format.ts              Price and item-count formatting
├── __tests__/
│   ├── category-card.test.tsx
│   ├── category-screen.test.tsx
│   ├── data.test.ts
│   ├── format.test.ts
│   ├── home.test.tsx
│   └── product-card.test.tsx
└── docs/
    └── screenshots/               Phone-size screenshots per milestone
```

## Data models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

Prices are whole rupees. `formatPrice` and `formatItemCount` in `src/utils/format.ts` produce the display text.

## Test scenarios

| File | Test |
| --- | --- |
| category-card.test.tsx | renders name and calls onPress with its category |
| product-card.test.tsx | shows name, quantity, rupee price and calls onAdd |
| product-card.test.tsx | name is capped at two lines |
| home.test.tsx | renders header, location and category heading |
| home.test.tsx | renders the title |
| home.test.tsx | renders an accessible search input |
| home.test.tsx | shows clear button and preview only for non-empty input |
| home.test.tsx | whitespace-only query shows no preview |
| home.test.tsx | renders one card per category |
| home.test.tsx | tapping a card pushes its route |
| category-screen.test.tsx | valid id shows name and title |
| category-screen.test.tsx | unknown id shows not-found without crashing |
| category-screen.test.tsx | not-found offers Back to Home |
| category-screen.test.tsx | shows only products of the selected category |
| category-screen.test.tsx | ADD alerts the product name |
| category-screen.test.tsx | header shows title and plural count |
| category-screen.test.tsx | valid empty category shows empty message, not not-found |
| category-screen.test.tsx | unknown id still shows the distinct not-found view |
| data.test.ts | categories have unique ids and at least 4 entries |
| data.test.ts | every product links to a real category |
| data.test.ts | catalog has at least 8 products and at least 2 in each of 4 categories |
| data.test.ts | product ids are unique |
| data.test.ts | prices are positive integers |
| format.test.ts | formats whole rupees with en-IN grouping |
| format.test.ts | pluralises |

## Screenshots

Captured from the web build at a 390 x 844 phone viewport, in dark mode.

| Milestone | Screen 1 | Screen 2 |
| --- | --- | --- |
| Assignment 1 | ![A1 home](docs/screenshots/a1-home.png) | ![A1 explore](docs/screenshots/a1-explore.png) |
| Assignment 2 | ![A2 category grid](docs/screenshots/a2-home.png) | ![A2 search preview](docs/screenshots/a2-search.png) |
| Assignment 3 | ![A3 category route](docs/screenshots/a3-category.png) | ![A3 category not found](docs/screenshots/a3-not-found.png) |
| Assignment 4 | ![A4 snacks products](docs/screenshots/a4-category.png) | ![A4 study gear products](docs/screenshots/a4-study-gear.png) |
| Assignment 5 | ![A5 home](docs/screenshots/home.png) | ![A5 two-column catalog](docs/screenshots/category.png) |
| Assignment 5 | ![A5 empty category](docs/screenshots/a5-empty.png) | |
