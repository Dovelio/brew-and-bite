// Menu catalog, featured categories, combo offer, and gallery imagery.
// Edit prices (in INR), descriptions, or image URLs here cleanly without touching UI components.

export const FALLBACK_FOOD_IMAGE =
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80';

export const HERO_MEDIA = {
  primary:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
  secondary:
    'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
  storyMain:
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
  storyDetail:
    'https://images.unsplash.com/photo-1764807504786-9b2b86865b6c?auto=format&fit=crop&w=900&q=80',
};

export const FEATURED_CATEGORIES = [
  {
    id: 'cat-coffee-tea',
    number: '01',
    name: 'Coffee & Tea',
    filterTarget: 'Coffee',
    description:
      'Single-origin Chikmagalur Arabica espresso, velvety lattes, and freshly brewed spiced masala chai.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-burgers-sandwiches',
    number: '02',
    name: 'Burgers & Sandwiches',
    filterTarget: 'Fast Food',
    description:
      'Hand-pressed crispy herb patties, artisanal sourdough toasties, and double-layered club sandwiches.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-fresh-juices',
    number: '03',
    name: 'Fresh Juices',
    filterTarget: 'Fresh Juices',
    description:
      'Cold-pressed seasonal orchard fruits, chilled melon blends, and crushed mint coolers made to order.',
    image:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-snacks-fries',
    number: '04',
    name: 'Snacks & Fries',
    filterTarget: 'Snacks',
    description:
      'Flaky oven-baked puffs, roasted garlic bread, crispy cheese balls, and golden peri-peri fries.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
  },
];

export const MENU_CATEGORIES = [
  'All',
  'Coffee',
  'Tea',
  'Fast Food',
  'Fresh Juices',
  'Snacks',
];

export const MENU_ITEMS = [
  // COFFEE
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    price: 160,
    badge: 'House Favorite',
    description:
      'Double ristretto of medium-roast Arabica topped with silky micro-foam and cocoa dust.',
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'Coffee',
    price: 120,
    description:
      'Rich, aromatic single-origin double shot with golden crema and dark chocolate notes.',
    image:
      'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cafe-latte',
    name: 'Café Latte',
    category: 'Coffee',
    price: 175,
    description:
      'Smooth espresso folded into steamed velvety milk for a mellow, comforting daily pour.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'Coffee',
    price: 185,
    badge: 'Bestseller',
    description:
      'Chilled espresso shaken with creamy milk, raw cane sweetness, and crushed ice.',
    image:
      'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mocha',
    name: 'Mocha',
    category: 'Coffee',
    price: 195,
    description:
      'Espresso meets melted 70% dark Belgian cocoa and steamed milk for pure warmth.',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  },

  // TEA
  {
    id: 'masala-tea',
    name: 'Masala Tea',
    category: 'Tea',
    price: 90,
    badge: 'Signature Chai',
    description:
      'Assam CTC leaves simmered with crushed green cardamom, cinnamon, cloves, and milk.',
    image:
      'https://images.unsplash.com/photo-1761483281417-778013dc0177?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ginger-tea',
    name: 'Ginger Tea',
    category: 'Tea',
    price: 95,
    description:
      'Freshly grated ginger root brewed slow with bold black tea for a soothing spice kick.',
    image:
      'https://images.unsplash.com/photo-1634043320927-60961dd8e258?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'green-tea',
    name: 'Green Tea',
    category: 'Tea',
    price: 110,
    description:
      'Delicate whole-leaf Darjeeling green tea steeped to crisp perfection with subtle floral aroma.',
    image:
      'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lemon-tea',
    name: 'Lemon Tea',
    category: 'Tea',
    price: 105,
    description:
      'Bright brewed black tea lifted with fresh yellow lemon juice, honey, and mint.',
    image:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
  },

  // FAST FOOD
  {
    id: 'classic-veg-burger',
    name: 'Classic Veg Burger',
    category: 'Fast Food',
    price: 165,
    description:
      'Crispy potato-herb patty, crunchy iceberg lettuce, tomato, and house mustard aioli in a brioche bun.',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cheese-burger',
    name: 'Cheese Burger',
    category: 'Fast Food',
    price: 195,
    badge: 'Bestseller',
    description:
      'Char-grilled patty layered with double aged cheddar melt, caramelized onions, and tangy pickles.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'grilled-sandwich',
    name: 'Grilled Sandwich',
    category: 'Fast Food',
    price: 155,
    description:
      'Panini-pressed artisanal bread stuffed with roasted bell peppers, sweet corn, mozzarella, and pesto.',
    image:
      'https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    category: 'Fast Food',
    price: 215,
    description:
      'Triple-decker toasted sourdough stacked with crisp greens, herb mayo, cheddar, and spiced slaw.',
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    category: 'Fast Food',
    price: 125,
    description:
      'Double-fried skin-on golden potato fries tossed with sea salt and served with roasted garlic dip.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'Fast Food',
    price: 145,
    description:
      'Crisp golden fries dusted in our smoky house peri-peri spice blend with cooling herb ranch.',
    image:
      'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80',
  },

  // FRESH JUICES
  {
    id: 'fresh-orange-juice',
    name: 'Fresh Orange Juice',
    category: 'Fresh Juices',
    price: 140,
    description:
      '100% cold-pressed Valencia oranges with zero added sugar—bright, pulpy, and sunshine-fresh.',
    image:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'watermelon-juice',
    name: 'Watermelon Juice',
    category: 'Fresh Juices',
    price: 130,
    description:
      'Chilled sun-ripened watermelon pressed to order with a hint of black salt and fresh lime.',
    image:
      'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mango-juice',
    name: 'Mango Juice',
    category: 'Fresh Juices',
    price: 155,
    badge: 'Seasonal Hit',
    description:
      'Velvety Alphonso mango nectar blended fresh over ice for rich tropical sweetness.',
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pineapple-juice',
    name: 'Pineapple Juice',
    category: 'Fresh Juices',
    price: 145,
    description:
      'Sweet and tangy golden pineapple pressed fresh with a whisper of roasted cumin.',
    image:
      'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mixed-fruit-juice',
    name: 'Mixed Fruit Juice',
    category: 'Fresh Juices',
    price: 165,
    description:
      'Vibrant orchard medley of orange, pomegranate, pineapple, and sweet apple pressed fresh.',
    image:
      'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'lemon-mint-cooler',
    name: 'Lemon Mint Cooler',
    category: 'Fresh Juices',
    price: 120,
    description:
      'Crushed garden mint, hand-squeezed lime, sparkling chilled water, and organic cane syrup.',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
  },

  // SNACKS
  {
    id: 'veg-puffs',
    name: 'Veg Puffs',
    category: 'Snacks',
    price: 85,
    description:
      'Golden flaky puff pastry baked crisp around spiced masala potatoes, peas, and roasted cumin.',
    image:
      'https://images.unsplash.com/photo-1682263167429-0dbcf2c1e127?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'garlic-bread',
    name: 'Garlic Bread',
    category: 'Snacks',
    price: 145,
    description:
      'Toasted rustic baguette slices brushed with confit garlic butter, oregano, and melted mozzarella.',
    image:
      'https://images.unsplash.com/photo-1556008531-57e6eefc7be4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cheese-balls',
    name: 'Cheese Balls',
    category: 'Snacks',
    price: 165,
    description:
      'Crunchy golden panko-crusted bites oozing with spiced cheddar, jalapeño, and sweet corn.',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'loaded-nachos',
    name: 'Loaded Nachos',
    category: 'Snacks',
    price: 190,
    badge: 'Shareable',
    description:
      'Crisp corn tortilla chips crowned with warm queso, house tomato salsa, black olives, and jalapeños.',
    image:
      'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80',
  },
];

export const SPECIAL_OFFER = {
  eyebrow: 'Daily Lounge Pairing',
  heading: 'Your Perfect Coffee Break',
  title: 'Coffee + Sandwich Combo',
  description:
    'Pair a freshly pulled Cappuccino or Cold Coffee with our signature Grilled Cheese Club Sandwich and a side of salted kettle fries. Built for unhurried lunches and late-afternoon catch-ups.',
  originalPrice: 365,
  offerPrice: 279,
  savings: 86,
  includes: ['1x Cappuccino or Cold Coffee', '1x Grilled Sandwich', '1x Mini Crispy Fries'],
  image:
    'https://images.unsplash.com/photo-1755880040123-8b0a5869d306?auto=format&fit=crop&w=1100&q=80',
  cartItem: {
    id: 'combo-coffee-sandwich',
    name: 'Coffee + Sandwich Combo',
    category: 'Special Combo',
    price: 279,
    description: 'Cappuccino or Cold Coffee paired with Grilled Sandwich & Mini Crispy Fries.',
    image:
      'https://images.unsplash.com/photo-1755880040123-8b0a5869d306?auto=format&fit=crop&w=900&q=80',
  },
};

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Precision Pour & Latte Art',
    category: 'Coffee Preparation',
    span: 'tall',
    image:
      'https://images.unsplash.com/photo-1531835207745-506a1bc035d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-2',
    title: 'Warm Wood & Morning Light',
    category: 'Café Interior',
    span: 'wide',
    image:
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1100&q=80',
  },
  {
    id: 'gal-3',
    title: 'Handcrafted Burgers & Brioche',
    category: 'Burgers & Sandwiches',
    span: 'square',
    image:
      'https://images.unsplash.com/photo-1555658094-ca794654362c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-4',
    title: 'Cold-Pressed Orchard Juices',
    category: 'Fresh Juices',
    span: 'square',
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-5',
    title: 'Golden Fries & Crisp Plates',
    category: 'Fries & Snacks',
    span: 'square',
    image:
      'https://images.unsplash.com/photo-1632985660129-0f67d8b1a48b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'gal-6',
    title: 'Shared Tables & Good Company',
    category: 'Café Moments',
    span: 'wide',
    image:
      'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1100&q=80',
  },
];
