import type { SiteConfig } from './types';
import { yelpConfig } from './yelp';

export const siteConfig: SiteConfig = {
  brand: {
    name: 'Venezia',
    subtitle: 'Osteria & Wine Bar',
    tagline: 'Handcrafted Italian Table — Rooted in Craft & Season.',
    establishedYear: 2004,
  },
  seo: {
    titleTemplate: '%s | Venezia Osteria & Wine Bar',
    defaultTitle: 'Venezia Osteria & Wine Bar | Authentic Italian Dining & Private Events',
    defaultDescription:
      'Homemade Italian fare, curated fine wines, and warm hospitality. Reserve a table, explore our dinner and lunch menus, or inquire about private dining.',
    siteUrl: 'https://www.veneziaosteria.example',
    locale: 'en_US',
    priceRange: '$$$',
    cuisine: ['Italian', 'Mediterranean', 'Wine Bar'],
  },
  a11y: {
    skipToContentLabel: 'Skip to main content',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    closeModalLabel: 'Close dialog',
    primaryNavLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
    footerNavLabel: 'Footer links',
    socialNavLabel: 'Social media links',
  },
  contact: {
    street: '6555 Sugarloaf Pkwy #309',
    cityStateZip: 'Duluth, GA 30097',
    phoneDisplay: '(770) 555-0197',
    phoneHref: 'tel:+17705550197',
    email: 'info@veneziaosteria.example',
    directionsUrl: 'https://maps.google.com/?q=6555+Sugarloaf+Pkwy+Duluth+GA+30097',
    mapEmbedUrl: '',
    hours: [
      { days: 'Monday – Thursday', hours: '11:30 AM – 9:30 PM' },
      { days: 'Friday – Saturday', hours: '11:30 AM – 10:30 PM' },
      { days: 'Sunday', hours: '12:00 PM – 9:00 PM' },
    ],
  },
  socials: [
    {
      platform: 'facebook',
      label: 'Follow us on Facebook',
      href: 'https://www.facebook.com/',
    },
    {
      platform: 'x',
      label: 'Follow us on X',
      href: 'https://x.com/',
    },
    {
      platform: 'instagram',
      label: 'Follow us on Instagram',
      href: 'https://www.instagram.com/',
    },
    {
      platform: 'yelp',
      label: 'View our profile on Yelp',
      href: yelpConfig.businessUrl,
    },
  ],
  externalIntegrations: {
    pickupUrl: '#pickup-placeholder',
    deliveryUrl: '#delivery-placeholder',
    privateDiningUrl: '/private-dining',
  },
  footer: {
    editorialNote:
      'An intimate contemporary osteria celebrating hand-rolled pasta, coastal seafood, and small-estate Italian wines.',
    visitLabel: 'Visit Us',
    hoursLabel: 'Hours',
    exploreLabel: 'Explore',
    copyrightText: 'Venezia Osteria & Wine Bar. All rights reserved.',
    newsletterCta: {
      label: 'Email Signup',
      modalTarget: 'newsletter',
      variant: 'primary',
    },
  },
};
