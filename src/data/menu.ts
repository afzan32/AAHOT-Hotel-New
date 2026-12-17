export type MenuCategory = 'ALL' | 'BURGERS' | 'RICE' | 'KOTTU' | 'SPECIALS';

export type MenuVisualVariant =
  | 'chicken-burger'
  | 'special-burger'
  | 'fried-rice'
  | 'seafood-rice'
  | 'chicken-kottu'
  | 'beef-kottu'
  | 'bbq-chapati'
  | 'shawarma';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'ALL'>;
  categoryLabel: string;
  description: string;
  /** Default is "Contact for price". Editable by restaurant administrator. */
  price: string;
  isPlaceholderPrice: boolean;
  image?: string;
  imageAlt: string;
  visualVariant: MenuVisualVariant;
  imagePositionClass?: string;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL' },
  { id: 'BURGERS', label: 'BURGERS' },
  { id: 'RICE', label: 'RICE' },
  { id: 'KOTTU', label: 'KOTTU' },
  { id: 'SPECIALS', label: 'SPECIALS' },
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'chicken-burger',
    name: 'Chicken Burger',
    category: 'BURGERS',
    categoryLabel: 'Burgers',
    description:
      'Golden-seared chicken fillet layered with melted cheese, crisp greens, and creamy signature sauce on a toasted sesame bun.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    image: '/src/assets/images/hero_chicken_burger_1797499077344.jpg',
    imageAlt: 'AAHOT Chicken Burger with melted cheese and fresh crisp vegetables',
    visualVariant: 'chicken-burger',
  },
  {
    id: 'special-burger',
    name: 'Special Burger',
    category: 'BURGERS',
    categoryLabel: 'Burgers',
    description:
      'Double-stacked house burger loaded with melted cheese, caramelized onions, pickles, and smoky sauce for bigger appetites.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    image: '/src/assets/images/special_beef_burger_1797499078208.jpg',
    imageAlt: 'AAHOT Special double burger on a dark wooden board',
    visualVariant: 'special-burger',
  },
  {
    id: 'chicken-fried-rice',
    name: 'Chicken Fried Rice',
    category: 'RICE',
    categoryLabel: 'Rice & Fried Rice',
    description:
      'Fragrant wok-tossed fried rice cooked with spiced chicken strips, scrambled egg, spring onions, and bold street-style seasoning.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    image: '/src/assets/images/chicken_fried_rice_1797499079384.jpg',
    imageAlt: 'Bowl of spiced Chicken Fried Rice with spring onions and chili',
    visualVariant: 'fried-rice',
  },
  {
    id: 'mixed-seafood-rice',
    name: 'Mixed Seafood Rice',
    category: 'RICE',
    categoryLabel: 'Rice & Fried Rice',
    description:
      'Aromatic Sri Lankan style fried rice tossed over high heat with assorted seafood, savory spices, and fresh herb garnish.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    imageAlt: 'Mixed Seafood Rice illustration card',
    visualVariant: 'seafood-rice',
  },
  {
    id: 'chicken-kottu',
    name: 'Chicken Kottu',
    category: 'KOTTU',
    categoryLabel: 'Kottu',
    description:
      'Chopped flatbread sizzled on a hot iron griddle with spiced chicken, curry leaves, onions, and savory masala gravy.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    image: '/src/assets/images/kottu_griddle_prep_1797499079068.jpg',
    imageAlt: 'Hot griddle preparation of Sri Lankan Chicken Kottu',
    visualVariant: 'chicken-kottu',
    imagePositionClass: 'object-left',
  },
  {
    id: 'beef-kottu',
    name: 'Beef Kottu',
    category: 'KOTTU',
    categoryLabel: 'Kottu',
    description:
      'Hearty shredded roti chopped fresh on the griddle with tender spiced beef, chilies, aromatic curry leaves, and rich sauce.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    image: '/src/assets/images/kottu_griddle_prep_1797499079068.jpg',
    imageAlt: 'Sizzling Sri Lankan Beef Kottu on an iron griddle',
    visualVariant: 'beef-kottu',
    imagePositionClass: 'object-center',
  },
  {
    id: 'bbq-chicken-chapati',
    name: 'BBQ Chicken with Chapati',
    category: 'SPECIALS',
    categoryLabel: 'Grilled & Specials',
    description:
      'Smoky flame-charred BBQ chicken glazed in house spices, served with warm blistered chapati flatbread and spiced gravy.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    image: '/src/assets/images/bbq_chicken_chapati_1797499080845.jpg',
    imageAlt: 'BBQ Chicken quarters served with chapati flatbread and red onions',
    visualVariant: 'bbq-chapati',
  },
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    category: 'SPECIALS',
    categoryLabel: 'Grilled & Specials',
    description:
      'Warm toasted wrap packed with spiced roasted chicken, crisp lettuce, ripe tomatoes, and rich creamy garlic sauce.',
    price: 'Contact for price',
    isPlaceholderPrice: false,
    image: '/src/assets/images/chicken_shawarma_wrap_1797499080788.jpg',
    imageAlt: 'Toasted Chicken Shawarma wrap sliced in half with garlic dip',
    visualVariant: 'shawarma',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt: string;
  spanClass?: string;
  variant: 'photo' | 'atmosphere';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-chicken-burger',
    title: 'Chicken Burgers',
    subtitle: 'Crispy fillet, melted cheese & toasted brioche',
    image: '/src/assets/images/hero_chicken_burger_1797499077344.jpg',
    imageAlt: 'Close-up of AAHOT crispy chicken burger with melted cheese',
    spanClass: 'md:col-span-2',
    variant: 'photo',
  },
  {
    id: 'gal-beef-burger',
    title: 'Special & Beef Burgers',
    subtitle: 'Double-stacked patties & caramelized onions',
    image: '/src/assets/images/special_beef_burger_1797499078208.jpg',
    imageAlt: 'Loaded double-patty burger on charred dark wood board',
    variant: 'photo',
  },
  {
    id: 'gal-kottu',
    title: 'Kottu Preparation',
    subtitle: 'Freshly chopped on the sizzling iron griddle',
    image: '/src/assets/images/kottu_griddle_prep_1797499079068.jpg',
    imageAlt: 'Sri Lankan kottu roti sizzling on an iron griddle',
    variant: 'photo',
  },
  {
    id: 'gal-fried-rice',
    title: 'Chicken Fried Rice',
    subtitle: 'Wok-tossed basmati with spiced chicken & chili',
    image: '/src/assets/images/chicken_fried_rice_1797499079384.jpg',
    imageAlt: 'Steaming bowl of spiced chicken fried rice',
    variant: 'photo',
  },
  {
    id: 'gal-bbq-chicken',
    title: 'BBQ Chicken & Chapati',
    subtitle: 'Flame-charred glaze with warm flatbread',
    image: '/src/assets/images/bbq_chicken_chapati_1797499080845.jpg',
    imageAlt: 'Smoky BBQ chicken quarters served with chapati',
    variant: 'photo',
  },
  {
    id: 'gal-shawarma',
    title: 'Chicken Shawarma',
    subtitle: 'Toasted wrap with spiced chicken & garlic sauce',
    image: '/src/assets/images/chicken_shawarma_wrap_1797499080788.jpg',
    imageAlt: 'Freshly toasted chicken shawarma wrap on wooden tray',
    variant: 'photo',
  },
  {
    id: 'gal-atmosphere',
    title: 'Colombo Fast-Food Atmosphere',
    subtitle: '7 Mohideen Masjid Road · Dine-in & Takeaway',
    imageAlt: 'AAHOT Colombo restaurant atmosphere card',
    spanClass: 'md:col-span-2',
    variant: 'atmosphere',
  },
];
