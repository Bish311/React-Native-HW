export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p-1',
    categoryId: 'stationery',
    name: 'A5 Ruled Notebook, 200 Pages',
    price: 60,
    quantity: '1 pc',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=A5+Ruled+Notebook%2C+200+Pages',
  },
  {
    id: 'p-2',
    categoryId: 'stationery',
    name: 'Gel Pen Set, Blue',
    price: 50,
    quantity: '5 pens',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Gel+Pen+Set%2C+Blue',
  },
  {
    id: 'p-3',
    categoryId: 'snacks',
    name: 'Roasted Masala Peanuts',
    price: 45,
    quantity: '150 g',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Roasted+Masala+Peanuts',
  },
  {
    id: 'p-4',
    categoryId: 'snacks',
    name: 'Oat Energy Bar',
    price: 35,
    quantity: '40 g',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Oat+Energy+Bar',
  },
  {
    id: 'p-5',
    categoryId: 'study-gear',
    name: 'Scientific Calculator',
    price: 650,
    quantity: '1 pc',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Scientific+Calculator',
  },
  {
    id: 'p-6',
    categoryId: 'study-gear',
    name: 'Foldable LED Desk Lamp',
    price: 499,
    quantity: '1 pc',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Foldable+LED+Desk+Lamp',
  },
  {
    id: 'p-7',
    categoryId: 'study-gear',
    name: 'Highlighter Pack',
    price: 80,
    quantity: '4 pcs',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Highlighter+Pack',
  },
  {
    id: 'p-8',
    categoryId: 'bottles',
    name: 'Steel Water Bottle',
    price: 349,
    quantity: '750 ml',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Steel+Water+Bottle',
  },
  {
    id: 'p-9',
    categoryId: 'bottles',
    name: 'Insulated Coffee Flask',
    price: 549,
    quantity: '500 ml',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Insulated+Coffee+Flask',
  },
  {
    id: 'p-10',
    categoryId: 'room-essentials',
    name: '4-Socket Extension Board',
    price: 299,
    quantity: '1 pc',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=4-Socket+Extension+Board',
  },
  {
    id: 'p-11',
    categoryId: 'room-essentials',
    name: 'Hanger Set',
    price: 120,
    quantity: '6 pcs',
    image: 'https://placehold.co/300x300/1B3358/F5A524/png?text=Hanger+Set',
  },
];
