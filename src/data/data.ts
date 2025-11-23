export interface Product {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  image: string;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Appetizers' },
  { id: '2', name: 'Main Course' },
  { id: '3', name: 'Dessert' },
  { id: '4', name: 'Beverages' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Caesar Salad',
    price: 8.99,
    categoryId: '1',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    inStock: true,
  },
  {
    id: '2',
    name: 'Garlic Bread',
    price: 4.99,
    categoryId: '1',
    image: 'https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400',
    inStock: true,
  },
  {
    id: '3',
    name: 'Grilled Chicken',
    price: 18.99,
    categoryId: '2',
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400',
    inStock: true,
  },
  {
    id: '4',
    name: 'Beef Steak',
    price: 24.99,
    categoryId: '2',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
    inStock: false,
  },
  {
    id: '5',
    name: 'Salmon Fillet',
    price: 22.99,
    categoryId: '2',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400',
    inStock: true,
  },
  {
    id: '6',
    name: 'Chocolate Cake',
    price: 6.99,
    categoryId: '3',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    inStock: true,
  },
  {
    id: '7',
    name: 'Ice Cream Sundae',
    price: 5.99,
    categoryId: '3',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    inStock: true,
  },
  {
    id: '8',
    name: 'Orange Juice',
    price: 3.99,
    categoryId: '4',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    inStock: true,
  },
  {
    id: '9',
    name: 'Coffee',
    price: 2.99,
    categoryId: '4',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400',
    inStock: true,
  },
  {
    id: '10',
    name: 'Iced Tea',
    price: 2.49,
    categoryId: '4',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
    inStock: true,
  },
];
