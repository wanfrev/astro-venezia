import menusPasta from '@assets/sections/menus-pasta.jpg';
import orderOnlineSpread from '@assets/sections/order-online.jpg';
import privateDiningTable from '@assets/sections/private-dining.jpg';
import { siteConfig } from './site';
import type {
  EditorialGridData,
  EventsPageData,
  InteractiveFormData,
  LocationPageData,
  OverlayBannerData,
  PageHeaderData,
  SplitFeatureData,
} from './types';

export const locationPageData: LocationPageData = {
  header: {
    eyebrow: 'Visit Us',
    title: 'Hours & Location',
    subtitle: 'Join us for weekday lunch, candlelit dinner, or Sunday aperitivo.',
  },
  addressLabel: 'Address',
  hoursLabel: 'Dining Hours',
  contactLabel: 'Direct Contact',
  directionsCtaLabel: 'Get Directions',
  yelpCtaLabel: 'View on Yelp',
  mapFallbackTitle: 'Located in the Heart of Sugarloaf',
  mapFallbackDescription:
    'Add your Google Maps embed URL inside src/data/site.ts (`contact.mapEmbedUrl`) to display an interactive map here.',
  parkingNote: 'Complimentary valet parking is available Thursday through Sunday evenings.',
};

export const eventsPageData: EventsPageData = {
  header: {
    eyebrow: 'Calendar',
    title: 'Upcoming Events',
    subtitle: 'Wine dinners, live Sunday jazz, and seasonal chef tastings.',
  },
  emptyMessage: 'New seasonal events are being announced soon. Join our VIP Mailing List to be notified first.',
  rsvpLabel: 'Reserve Spot',
  privateEventsCta: {
    heading: 'Planning a Private Celebration?',
    description:
      'Our hospitality team designs bespoke menus and wine pairings for birthdays, anniversaries, and executive gatherings.',
    cta: {
      label: 'Explore Private Dining',
      href: '/private-dining',
      variant: 'secondary',
    },
  },
};

export const orderOnlinePageData: {
  header: PageHeaderData;
  banner: OverlayBannerData;
  highlights: EditorialGridData;
} = {
  header: {
    eyebrow: 'Takeout & Delivery',
    title: 'Order Online',
    subtitle: 'Enjoy handmade pasta, wood-fired flatbreads, and family-style Italian dinners at home.',
  },
  banner: {
    heading: 'Fresh From Our Kitchen',
    description: 'Select curbside pickup for direct hand-off or local delivery straight to your table.',
    image: orderOnlineSpread,
    imageAlt: 'Italian cuisine tabletop spread prepared for takeout and delivery.',
    actions: [
      { label: 'Order Pick Up', href: siteConfig.externalIntegrations.pickupUrl, variant: 'inverse' },
      { label: 'Order Delivery', href: siteConfig.externalIntegrations.deliveryUrl, variant: 'inverse' },
    ],
  },
  highlights: {
    heading: 'Curated For Home Dining',
    subheading: 'Every order is packed in insulated containers so pastas and sauces arrive vibrant and hot.',
    columns: 3,
    surface: 'elevated',
    items: [
      {
        eyebrow: 'Serves 4 – 6',
        title: 'Sunday Family Pasta Feast',
        description: 'Choice of two handmade pastas, classic Caesar salad, warm garlic focaccia, and house tiramisu.',
      },
      {
        eyebrow: 'Curbside',
        title: 'Dedicated Pickup Lanes',
        description: 'Call upon arrival and our host team will bring your order directly to your vehicle.',
      },
      {
        eyebrow: 'Catering',
        title: 'Office & Event Trays',
        description: 'Need trays for 15 or more guests? Reach out via Private Dining with 24 hours notice.',
        cta: { label: 'Inquire for Catering', href: '/private-dining', variant: 'outline' },
      },
    ],
  },
};

export const privateDiningPageData: {
  header: PageHeaderData;
  feature: SplitFeatureData;
  spaces: EditorialGridData;
  inquiryForm: InteractiveFormData;
} = {
  header: {
    eyebrow: 'Gatherings & Celebrations',
    title: 'Private Dining',
    subtitle: 'Tailored Italian hospitality for intimate dinners, corporate receptions, and milestone celebrations.',
  },
  feature: {
    id: 'private-dining-intro',
    eyebrow: 'Bespoke Hospitality',
    heading: 'Your Table, Our Craft',
    headingStyle: 'script',
    description:
      'From curated multi-course prix-fixe menus to dedicated sommelier pairings and audiovisual support, our events director handles every detail effortlessly.',
    cta: { label: 'Jump to Inquiry Form', href: '#private-dining-inquiry', variant: 'inverse' },
    image: privateDiningTable,
    imageAlt: 'Candlelit private dining room table set with steak and red wine.',
    mediaPosition: 'right',
    surface: 'accent',
  },
  spaces: {
    heading: 'Our Private Salons',
    subheading: 'Flexible spaces designed for warmth, acoustic privacy, and elevated presentation.',
    columns: 3,
    surface: 'surface',
    items: [
      {
        eyebrow: 'Up to 18 Guests',
        title: 'La Cantina Wine Room',
        meta: 'Seated dinner & wine tastings',
        description: 'Enclosed in floor-to-ceiling glass overlooking our Italian cellar with a single walnut banquet table.',
      },
      {
        eyebrow: 'Up to 45 Guests',
        title: 'Il Giardino Salon',
        meta: 'Rehearsal dinners & corporate events',
        description: 'Sunlit private dining room with French doors, dedicated bar service, and presentation screen.',
      },
      {
        eyebrow: 'Up to 120 Guests',
        title: 'Full Restaurant Buyout',
        meta: 'Weddings & gala evenings',
        description: 'Exclusive use of our main dining room, bar lounge, and patio with custom culinary stations.',
      },
    ],
  },
  inquiryForm: {
    id: 'private-dining-inquiry',
    heading: 'Request Event Availability',
    description: 'Share your preferred date and guest count; our events coordinator responds within one business day.',
    fields: [
      { id: 'pd-name', name: 'name', label: 'Full Name', type: 'text', required: true, halfWidth: true },
      { id: 'pd-email', name: 'email', label: 'Email Address', type: 'email', required: true, halfWidth: true },
      { id: 'pd-phone', name: 'phone', label: 'Phone Number', type: 'tel', required: true, halfWidth: true },
      { id: 'pd-date', name: 'eventDate', label: 'Preferred Event Date', type: 'date', required: true, halfWidth: true },
      {
        id: 'pd-guests',
        name: 'guestCount',
        label: 'Estimated Guest Count',
        type: 'select',
        required: true,
        halfWidth: true,
        options: [
          { value: '10-18', label: '10 – 18 Guests (La Cantina)' },
          { value: '19-45', label: '19 – 45 Guests (Il Giardino)' },
          { value: '46-120', label: '46 – 120 Guests (Full Buyout)' },
        ],
      },
      {
        id: 'pd-occasion',
        name: 'occasion',
        label: 'Occasion Type',
        type: 'select',
        required: true,
        halfWidth: true,
        options: [
          { value: 'celebration', label: 'Birthday / Anniversary' },
          { value: 'corporate', label: 'Corporate Dinner' },
          { value: 'rehearsal', label: 'Rehearsal Dinner / Wedding' },
          { value: 'other', label: 'Other Gathering' },
        ],
      },
      {
        id: 'pd-notes',
        name: 'notes',
        label: 'Event Details & Menu Preferences',
        type: 'textarea',
        placeholder: 'Tell us about your vision, timing, or dietary considerations...',
      },
    ],
    submitLabel: 'Send Event Inquiry',
    successMessage: 'Grazie! Your private dining inquiry has been received. Our events team will reach out shortly.',
  },
};

export const aboutPageData: {
  header: PageHeaderData;
  storyFeature: SplitFeatureData;
  pillars: EditorialGridData;
} = {
  header: {
    eyebrow: 'Since 2004',
    title: 'Our Story',
    subtitle: 'A family table built on regional Italian recipes, hand-rolled pasta, and genuine warmth.',
  },
  storyFeature: {
    id: 'our-philosophy',
    eyebrow: 'Tradizione & Cuore',
    heading: 'Made From Scratch, Every Morning',
    headingStyle: 'script',
    description:
      'Founded in 2004, Venezia brings together the coastal brightness of Naples and the cellar-rich traditions of Northern Italy. From extruding bronze-die pasta at dawn to simmering San Marzano tomatoes for hours, we honor unhurried Italian cooking.',
    cta: { label: 'Explore Our Menus', href: '/menus', variant: 'secondary' },
    image: menusPasta,
    imageAlt: 'House-made Italian pasta plated fresh in the kitchen.',
    mediaPosition: 'left',
    surface: 'surface',
  },
  pillars: {
    heading: 'What Defines Venezia',
    columns: 3,
    surface: 'elevated',
    items: [
      {
        eyebrow: '01 · Ingredients',
        title: 'Imported & Seasonal',
        description: 'We pair DOP Italian cheeses, olive oils, and San Marzano tomatoes with regional Georgia produce.',
      },
      {
        eyebrow: '02 · The Cellar',
        title: 'Curated Wine Program',
        description: 'Over 250 selections spanning Piedmont, Tuscany, Sicily, and Napa Valley, curated for every palate.',
      },
      {
        eyebrow: '03 · Hospitality',
        title: 'Unhurried Service',
        description: 'Whether a weekday lunch or a golden anniversary, every guest is welcomed like family.',
      },
    ],
  },
};

export const policiesPageData: {
  header: PageHeaderData;
  policies: EditorialGridData;
} = {
  header: {
    eyebrow: 'Guest Information',
    title: 'Dining Policies',
    subtitle: 'Helpful details so your visit with us is seamless and enjoyable.',
  },
  policies: {
    columns: 2,
    surface: 'surface',
    items: [
      {
        eyebrow: 'Reservations',
        title: 'Grace Period & Large Parties',
        description:
          'We hold reservations for 15 minutes past the booked time. For parties of 8 or more, please contact our host stand directly or book through Private Dining.',
      },
      {
        eyebrow: 'Attire',
        title: 'Smart Casual Dress Code',
        description:
          'We invite guests to dine in smart casual or business casual attire. Please refrain from athletic wear or beachwear in the main dining room.',
      },
      {
        eyebrow: 'Cellar',
        title: 'Corkage Policy',
        description:
          'Guests may bring up to two 750ml bottles of wine not currently featured on our cellar list for a $35 corkage fee per bottle.',
      },
      {
        eyebrow: 'Celebrations',
        title: 'Outside Desserts & Health Code',
        description:
          'In accordance with local health guidelines, outside cakes must originate from a licensed commercial bakery. A $4 per-guest plating fee applies.',
      },
    ],
  },
};

export const giftCardsPageData: {
  header: PageHeaderData;
  overview: EditorialGridData;
  purchaseForm: InteractiveFormData;
} = {
  header: {
    eyebrow: 'Give The Gift Of Dining',
    title: 'Gift Cards',
    subtitle: 'Share handmade Italian cuisine and fine wine for birthdays, holidays, and client appreciation.',
  },
  overview: {
    columns: 2,
    surface: 'elevated',
    items: [
      {
        eyebrow: 'Holiday Bonus',
        title: '20% Bonus Card Promotion',
        description:
          'Receive a complimentary 20% promotional dining card with every gift card purchase of $100 or more during seasonal campaigns.',
      },
      {
        eyebrow: 'Delivery',
        title: 'Mailed Presentation Envelope',
        description:
          'Physical gift cards are packaged in our embossed cream envelope. Please allow 48–72 hours for processing prior to mailing, or pick up in person daily.',
      },
    ],
  },
  purchaseForm: {
    id: 'purchase',
    heading: 'Request a Physical Gift Card',
    description: 'Select an amount and recipient details below. Connect Toast or Stripe Checkout when ready for live card processing.',
    amountLabel: 'Select Gift Card Amount',
    amountFieldName: 'amount',
    amountOptions: ['$50', '$100', '$150', '$250', '$500'],
    fields: [
      { id: 'gc-recipient', name: 'recipientName', label: 'Recipient Name', type: 'text', required: true, halfWidth: true },
      { id: 'gc-sender', name: 'senderName', label: 'Your Name', type: 'text', required: true, halfWidth: true },
      { id: 'gc-email', name: 'senderEmail', label: 'Your Email', type: 'email', required: true, halfWidth: true },
      { id: 'gc-address', name: 'mailingAddress', label: 'Mailing Address', type: 'text', required: true, halfWidth: true },
      {
        id: 'gc-message',
        name: 'message',
        label: 'Personal Note (Optional)',
        type: 'textarea',
        placeholder: 'Buon compleanno! Enjoy dinner on us...',
      },
    ],
    submitLabel: 'Submit Gift Card Request',
    successMessage: 'Thank you! Your gift card request has been logged. Our host desk will confirm fulfillment details via email.',
    note: 'Gift cards never expire and may be redeemed for dine-in, private dining, or curbside takeout.',
  },
};

export const careersPageData: {
  header: PageHeaderData;
  roles: EditorialGridData;
  applicationForm: InteractiveFormData;
} = {
  header: {
    eyebrow: 'Join Our Team',
    title: 'Careers',
    subtitle: 'We are always looking for passionate culinary and front-of-house hospitality professionals.',
  },
  roles: {
    heading: 'Open Positions',
    columns: 3,
    surface: 'elevated',
    items: [
      {
        eyebrow: 'Front of House',
        title: 'Dining Room Server',
        meta: 'Full-Time & Part-Time',
        description: 'Wine knowledge, genuine hospitality, and fine-dining pacing in a supportive team environment.',
      },
      {
        eyebrow: 'Kitchen',
        title: 'Line & Pasta Cook',
        meta: 'Full-Time',
        description: 'Hands-on experience with fresh pasta extrusion, sauté station precision, and seasonal prep.',
      },
      {
        eyebrow: 'Bar Program',
        title: 'Bartender / Sommelier Support',
        meta: 'Evenings & Weekends',
        description: 'Craft classic Italian aperitivi and guide guests through our regional wine selections.',
      },
    ],
  },
  applicationForm: {
    id: 'careers-form',
    heading: 'Apply Today',
    description: 'Introduce yourself below and our General Manager will follow up to schedule an interview.',
    fields: [
      { id: 'car-name', name: 'name', label: 'Full Name', type: 'text', required: true, halfWidth: true },
      { id: 'car-email', name: 'email', label: 'Email Address', type: 'email', required: true, halfWidth: true },
      { id: 'car-phone', name: 'phone', label: 'Phone Number', type: 'tel', required: true, halfWidth: true },
      {
        id: 'car-role',
        name: 'role',
        label: 'Position of Interest',
        type: 'select',
        required: true,
        halfWidth: true,
        options: [
          { value: 'server', label: 'Dining Room Server' },
          { value: 'cook', label: 'Line & Pasta Cook' },
          { value: 'bartender', label: 'Bartender / Wine Team' },
          { value: 'host', label: 'Host / Guest Relations' },
        ],
      },
      {
        id: 'car-exp',
        name: 'experience',
        label: 'Brief Hospitality Background',
        type: 'textarea',
        required: true,
        placeholder: 'Share your previous restaurant experience and availability...',
      },
    ],
    submitLabel: 'Submit Application',
    successMessage: 'Thank you for applying! Our hiring manager reviews applications every week.',
  },
};

export const pressPageData: {
  header: PageHeaderData;
  mentions: EditorialGridData;
} = {
  header: {
    eyebrow: 'In The News',
    title: 'Press & Recognition',
    subtitle: 'Editorial spotlights, wine awards, and community features.',
  },
  mentions: {
    columns: 2,
    surface: 'surface',
    items: [
      {
        eyebrow: 'Dining Feature · 2026',
        title: 'Top Neighborhood Italian Tables Worth the Drive',
        description:
          'Praised for its bright white-tablecloth charm, handmade tagliatelle al tartufo, and warm family hospitality.',
        cta: { label: 'Media Inquiries', href: '/contact', variant: 'outline' },
      },
      {
        eyebrow: 'Wine Program · 2022–2026',
        title: 'Five Consecutive Years of Cellar Recognition',
        description:
          'Honored for depth across Piedmont, Tuscany, and boutique Italian varietals curated to pair with house-made pasta.',
        cta: { label: 'View Wine List', href: '/menus', variant: 'outline' },
      },
    ],
  },
};

export const contactPageData: {
  header: PageHeaderData;
  contactForm: InteractiveFormData;
} = {
  header: {
    eyebrow: 'Get In Touch',
    title: 'Contact Us',
    subtitle: 'Questions about dining, dietary accommodations, press, or upcoming celebrations? We are glad to help.',
  },
  contactForm: {
    id: 'contact-form',
    heading: 'Send a Message',
    description: `For immediate same-day seating requests, please call ${siteConfig.contact.phoneDisplay}.`,
    fields: [
      { id: 'ct-name', name: 'name', label: 'Your Name', type: 'text', required: true, halfWidth: true },
      { id: 'ct-email', name: 'email', label: 'Email Address', type: 'email', required: true, halfWidth: true },
      { id: 'ct-phone', name: 'phone', label: 'Phone Number', type: 'tel', halfWidth: true },
      {
        id: 'ct-topic',
        name: 'topic',
        label: 'Inquiry Type',
        type: 'select',
        required: true,
        halfWidth: true,
        options: [
          { value: 'general', label: 'General Inquiry' },
          { value: 'dietary', label: 'Dietary / Allergy Question' },
          { value: 'press', label: 'Press & Media Inquiry' },
          { value: 'gift-cards', label: 'Gift Cards Support' },
        ],
      },
      {
        id: 'ct-message',
        name: 'message',
        label: 'Your Message',
        type: 'textarea',
        required: true,
        placeholder: 'How can our hospitality team assist you?',
      },
    ],
    submitLabel: 'Send Message',
    successMessage: 'Thank you for reaching out! Our team will respond within one business day.',
  },
};
