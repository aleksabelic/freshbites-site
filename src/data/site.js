// Single place for contact details and navigation.
export const site = {
  name: 'Fresh Bites',
  tagline: 'Live Life Fresh',
  description:
    'Fresh Bites smart vending machines bring fresh, healthy meals to apartment lobbies, offices and campuses 24/7/365.',
  email: 'info@freshbites.co',
  phone: '+1.206.356.8777',
  phoneHref: 'tel:+12063568777',
  address: ['5319 SW Westgate Dr., Suite 207', 'Portland, OR 97221'],
  // Exact profile URLs still to be confirmed from the archived page. Links are hidden until set.
  social: [
    { label: 'Facebook', href: '' },
    { label: 'Instagram', href: '' },
    { label: 'LinkedIn', href: '' },
  ],
};

// Split navigation around the centred logo, as on the original site.
export const navLeft = [
  { label: 'Home', href: '/' },
  {
    label: 'About us', href: '/about/',
    children: [
      { label: 'Vision and Values', href: '/about/#vision' },
      { label: 'Inspiration', href: '/about/#inspiration' },
      { label: 'Technology', href: '/about/#technology' },
    ],
  },
  { label: 'Locations', href: '/locations/' },
];
export const navRight = [
  {
    label: 'Food', href: '/food/',
    children: [
      { label: 'Menus', href: '/food/#menus' },
      { label: 'Partners', href: '/food/#partners' },
    ],
  },
  { label: 'Careers', href: '/join-us/' },
  { label: 'Contact us', href: '/contact/' },
];
