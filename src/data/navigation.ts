import type { NavigationConfig } from './types';

export const navigationConfig: NavigationConfig = {
  main: [
    { label: 'Hours & Location', href: '/location' },
    { label: 'Menus', href: '/menus' },
    { label: 'Events', href: '/events' },
    { label: 'Order Online', href: '/order-online' },
    { label: 'Private Dining', href: '/private-dining' },
    { label: 'Our Policies', href: '/our-policies' },
    { label: 'About', href: '/about-us' },
    {
      label: 'Gift Cards',
      children: [
        { label: 'Overview', href: '/gift-cards' },
        { label: 'Physical Gift Cards', href: '/gift-cards#purchase' },
      ],
    },
  ],
  headerCta: {
    label: 'Reservations',
    modalTarget: 'reservations',
    variant: 'primary',
  },
  footerLinks: [
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Contact', href: '/contact' },
  ],
  mobileBarActions: [
    { label: 'Menus', href: '/menus', variant: 'outline' },
    { label: 'Reservations', modalTarget: 'reservations', variant: 'primary' },
  ],
};
