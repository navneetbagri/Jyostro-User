import Assets from '../../Utils/Assets';

/** In-app catalog until API wiring. */
export const SHOP_PRODUCTS = [
  {
    id: 'p1',
    title: 'Bhagabat katha',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    image: Assets.homeCard,
    rating: '4.2',
    mrp: 1999,
    price: 889,
    discountPercent: 56,
  },
  {
    id: 'p2',
    title: 'Bhagabat katha',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud.',
    image: Assets.homeCard,
    rating: '4.2',
    mrp: 1999,
    price: 889,
    discountPercent: 56,
  },
  {
    id: 'p3',
    title: 'Santoshi mata katha',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit.',
    image: Assets.homeCard,
    rating: '4.5',
    mrp: 1299,
    price: 699,
    discountPercent: 46,
  },
  {
    id: 'p4',
    title: 'Griha Pravesh kit',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident.',
    image: Assets.homeCard,
    rating: '4.0',
    mrp: 2499,
    price: 1199,
    discountPercent: 52,
  },
  {
    id: 'p5',
    title: 'Navgraha yantra',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus.',
    image: Assets.homeCard,
    rating: '4.8',
    mrp: 899,
    price: 449,
    discountPercent: 50,
  },
  {
    id: 'p6',
    title: 'Pooja samagri set',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nemo enim ipsam voluptatem quia voluptas.',
    image: Assets.homeCard,
    rating: '4.3',
    mrp: 1599,
    price: 799,
    discountPercent: 50,
  },
];

export const getShopProductById = id =>
  SHOP_PRODUCTS.find(p => String(p.id) === String(id)) ?? SHOP_PRODUCTS[0];
