// Brand identity, contact details, and hours — edit here to rebrand or customize easily.
export const BRAND = {
  name: 'BREW & BITE',
  tagline: 'Specialty Café & Food Lounge',
  est: 'EST. 2021',
  description:
    'A warm neighborhood sanctuary for small-batch Arabica brews, slow-steeped spiced teas, handcrafted sandwiches, and cold-pressed fruit juices.',
  address: {
    line1: '42, 100 Feet Road, HAL 2nd Stage',
    line2: 'Indiranagar, Bengaluru 560038',
    mapsUrl: 'https://maps.google.com/?q=Indiranagar+100+Feet+Road+Bengaluru',
  },
  phone: '+91 80 4123 7890',
  email: 'hello@brewandbite.in',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 10:30 PM' },
    { days: 'Saturday – Sunday', time: '8:30 AM – 11:30 PM' },
  ],
  socials: [
    { label: 'Instagram', handle: '@brewandbite.cafe', href: 'https://instagram.com' },
    { label: 'Facebook', handle: 'Brew & Bite Lounge', href: 'https://facebook.com' },
    { label: 'X / Twitter', handle: '@brewandbite', href: 'https://x.com' },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Menu', to: '/menu' },
  { label: 'About Us', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];
