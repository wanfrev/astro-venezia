import type { YelpConfig } from './types';

/**
 * Central Yelp integration configuration.
 *
 * When the restaurant's Yelp account is ready:
 * 1. Set `configured: true`
 * 2. Update `businessUrl` and `businessId` (from Yelp for Business)
 * 3. For Yelp Guest Manager bookings, set `reservations.mode` to 'yelp-guest-manager'
 *    and paste the booking/embed URLs from Yelp for Business -> Widgets.
 * 4. For reviews:
 *    - 'embed': paste official Yelp review embed snippets in `widgetEmbedHtml` or use `fallbackReviews`
 *    - 'widget': paste a third-party Yelp review aggregator snippet in `widgetEmbedHtml`
 *    - 'api': enable an Astro server adapter, set YELP_API_KEY in .env, and fetch via /api/yelp-reviews (<24h cache)
 */
export const yelpConfig: YelpConfig = {
  configured: false,
  businessName: 'Venezia Osteria & Wine Bar',
  businessUrl: 'https://www.yelp.com/',
  businessId: '',
  ratingSummary: {
    rating: 4.7,
    reviewCount: 420,
    label: 'Rated on Yelp',
  },
  reservations: {
    mode: 'custom-form',
    bookingUrl: 'https://www.yelp.com/',
    embedIframeUrl: '',
    ctaLabel: 'Book via Yelp',
  },
  reviews: {
    enabled: true,
    heading: 'Guest Reviews',
    subtitle: 'See what our guests are saying on Yelp.',
    ctaLabel: 'Read More on Yelp',
    mode: 'embed',
    widgetEmbedHtml: '',
    fallbackReviews: [
      {
        id: 'placeholder-1',
        authorName: 'Elena M.',
        rating: 5,
        excerpt:
          'Handmade pasta cooked to perfection, an unforgettable wine list, and attentive service that makes every celebration feel special.',
        url: 'https://www.yelp.com/',
        timeCreated: 'Placeholder review — replace with Yelp embed or API data',
      },
      {
        id: 'placeholder-2',
        authorName: 'Marcus R.',
        rating: 5,
        excerpt:
          'Classic white-tablecloth Italian hospitality with cozy warmth. The seared scallops and house tiramisu are remarkable.',
        url: 'https://www.yelp.com/',
        timeCreated: 'Placeholder review — replace with Yelp embed or API data',
      },
      {
        id: 'placeholder-3',
        authorName: 'Sophia T.',
        rating: 5,
        excerpt:
          'We hosted our anniversary dinner in the private dining room. Every course arrived hot, fresh, and thoughtfully paired.',
        url: 'https://www.yelp.com/',
        timeCreated: 'Placeholder review — replace with Yelp embed or API data',
      },
    ],
  },
};
