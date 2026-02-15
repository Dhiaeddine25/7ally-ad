import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic Vanilla Cake',
    description: 'Moist vanilla sponge cake with smooth buttercream frosting',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
    category: 'cakes',
    featured: true,
  },
  {
    id: '2',
    name: 'Chocolate Dream Cake',
    description: 'Rich chocolate layers with ganache and chocolate shavings',
    price: 4000,
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800&q=80',
    category: 'cakes',
    featured: true,
  },
  {
    id: '3',
    name: 'Strawberry Delight',
    description: 'Fresh strawberries with cream cheese frosting',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80',
    category: 'cakes',
    featured: true,
  },
  {
    id: '4',
    name: 'Red Velvet Cake',
    description: 'Velvety red cake with cream cheese frosting',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=800&q=80',
    category: 'cakes',
  },
  {
    id: '5',
    name: 'Caramel Macchiato Cake',
    description: 'Coffee-infused sponge with caramel drizzle',
    price: 3800,
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80',
    category: 'cakes',
  },
  {
    id: '6',
    name: 'Lemon Bliss Cake',
    description: 'Zesty lemon cake with tangy lemon glaze',
    price: 3600,
    image: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=800&q=80',
    category: 'cakes',
  },
  {
    id: '7',
    name: 'Chocolate Chip Cookies',
    description: 'Classic cookies with premium chocolate chips',
    price: 800,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80',
    category: 'cookies',
    featured: true,
  },
  {
    id: '8',
    name: 'Almond Biscotti',
    description: 'Crunchy Italian almond cookies, perfect with coffee',
    price: 900,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80',
    category: 'cookies',
  },
  {
    id: '9',
    name: 'Butter Cookies Box',
    description: 'Assorted butter cookies in elegant packaging',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=800&q=80',
    category: 'cookies',
  },
  {
    id: '10',
    name: 'Macarons Assortment',
    description: 'French macarons in 6 delicious flavors',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&q=80',
    category: 'pastries',
  },
  {
    id: '11',
    name: 'Baklava Box',
    description: 'Traditional honey and nut baklava',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800&q=80',
    category: 'pastries',
  },
  {
    id: '12',
    name: 'Croissants (6 pieces)',
    description: 'Freshly baked buttery croissants',
    price: 1000,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
    category: 'pastries',
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((product) => product.featured);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter((product) => product.category === category);
};
