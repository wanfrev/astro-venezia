import heroPasta from '@assets/hero/hero-pasta.jpg';
import heroScallops from '@assets/hero/hero-scallops.jpg';
import heroSpaghetti from '@assets/hero/hero-spaghetti.jpg';
import menusPasta from '@assets/sections/menus-pasta.jpg';
import orderOnlineSpread from '@assets/sections/order-online.jpg';
import privateDiningTable from '@assets/sections/private-dining.jpg';
import { siteConfig } from './site';
import type { HomePageData } from './types';

export const homeData: HomePageData = {
  hero: {
    regionLabel: 'Featured Italian dishes',
    eyebrow: 'Duluth, Georgia · Est. 2004',
    headline: 'An Intimate Italian Table',
    subheadline:
      'Hand-rolled pasta, coastal seafood, and small-production Italian wines served in warm, unhurried hospitality.',
    actions: [
      {
        label: 'Reserve a Table',
        modalTarget: 'reservations',
        variant: 'primary',
      },
      {
        label: 'Explore Menus',
        href: '/menus',
        variant: 'inverse',
      },
    ],
    prevLabel: 'Previous dish photo',
    nextLabel: 'Next dish photo',
    pauseLabel: 'Pause motion',
    playLabel: 'Play motion',
    slides: [
      {
        image: heroPasta,
        alt: 'Handmade artisanal rigatoni in San Marzano tomato sauce with fresh basil and shaved Parmigiano-Reggiano on white linen.',
      },
      {
        image: heroScallops,
        alt: 'Pan-seared sea scallops plated over saffron risotto with microgreens and a glass of chilled white wine.',
      },
      {
        image: heroSpaghetti,
        alt: 'Classic Italian spaghetti and braised meatballs in glossy tomato sauce with fresh basil.',
      },
    ],
  },
  ticker: {
    ariaLabel: 'House culinary highlights',
    items: [
      'Bronze-Die Pasta Made Daily',
      '250+ Italian Cellar Selections',
      'Private Dining & Wine Salons',
      'Seasonal Mediterranean Harvest',
      'Curbside & Evening Valet',
    ],
  },
  intro: {
    scriptHeading: 'The Art of Slow Dining',
    uppercaseSubtitle: 'La Cucina Contemporanea · Est. 2004',
    description:
      'Born from Neapolitan warmth and Northern Italian restraint, our kitchen lets peak-season ingredients, hand-extruded dough, and wood-fired hearth flavors speak quietly and memorably.',
  },
  privateDining: {
    id: 'private-dining',
    eyebrow: 'La Cantina & Il Giardino',
    heading: 'Private Dining',
    headingStyle: 'script',
    description:
      'Host candlelit milestone dinners, sommelier-guided tastings, and corporate gatherings in our architectural wine salons with tailored seasonal menus.',
    cta: {
      label: 'Inquire Here',
      href: siteConfig.externalIntegrations.privateDiningUrl,
      variant: 'inverse',
    },
    image: privateDiningTable,
    imageAlt: 'Candlelit private dining table set with seared prime ribeye, roasted rosemary potatoes, and glasses of red Italian wine.',
    mediaPosition: 'right',
    surface: 'accent',
  },
  menus: {
    id: 'menus-preview',
    eyebrow: 'From Dawn to Last Pour',
    heading: 'Seasonal Menus',
    headingStyle: 'script',
    description:
      'Explore handmade pastas, seared diver scallops, artisanal flatbreads, and an award-winning cellar of Italian and California wines crafted for lunch and evening dining.',
    cta: {
      label: 'View Menus',
      href: '/menus',
      variant: 'primary',
    },
    image: menusPasta,
    imageAlt: 'Handmade tagliatelle pasta tossed with crispy pancetta, cracked black pepper, and aged pecorino.',
    mediaPosition: 'left',
    surface: 'surface',
  },
  orderOnline: {
    heading: 'Order Online',
    description:
      'Bring the flavors of Venezia home with freshly prepared Italian classics available for curbside pick up or local delivery.',
    image: orderOnlineSpread,
    imageAlt: 'Table spread of wood-fired margherita flatbread, antipasti board, handmade pasta, olives, and crusty bread.',
    actions: [
      {
        label: 'Pick Up',
        href: siteConfig.externalIntegrations.pickupUrl,
        variant: 'inverse',
      },
      {
        label: 'Delivery',
        href: siteConfig.externalIntegrations.deliveryUrl,
        variant: 'inverse',
      },
    ],
  },
  awards: {
    ariaLabel: 'Hospitality and wine program awards',
    items: [
      { organization: 'Cellar Selection', title: 'Award of Excellence', year: '2022' },
      { organization: 'Cellar Selection', title: 'Award of Excellence', year: '2023' },
      { organization: 'Cellar Selection', title: 'Award of Excellence', year: '2024' },
      { organization: 'Cellar Selection', title: 'Award of Excellence', year: '2025' },
      { organization: 'Cellar Selection', title: 'Award of Excellence', year: '2026' },
    ],
  },
  socialConnect: {
    heading: "Let's Connect",
  },
  newsletter: {
    heading: 'Join our VIP Mailing List',
    subtitle: 'Be the first to hear about seasonal menus, wine dinners, and special celebrations.',
    cta: {
      label: 'Email Signup',
      modalTarget: 'newsletter',
      variant: 'secondary',
    },
  },
  promoModal: {
    enabled: true,
    storageKey: 'venezia-holiday-promo-v1',
    eyebrow: 'Enjoy A',
    highlight: '20% BONUS',
    subtitle: 'On All Gift Card Purchases.',
    description:
      'Share the warmth of Venezia this season and receive a complimentary 20% bonus card with every gift card purchase.',
    note: 'Please allow 48–72 hours for processing prior to mailing.',
    cta: {
      label: 'Purchase Here',
      href: '/gift-cards',
      variant: 'primary',
    },
    image: heroScallops,
    imageAlt: 'Fine Italian seafood plated on white linen for holiday gift card promotion.',
  },
};
