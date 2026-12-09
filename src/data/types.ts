import type { ImageMetadata } from 'astro';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'inverse' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type SurfaceVariant = 'surface' | 'elevated' | 'accent' | 'dark';
export type ContainerSize = 'prose' | 'site' | 'wide';
export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg';

export interface CtaAction {
  label: string;
  href?: string;
  external?: boolean;
  modalTarget?: 'reservations' | 'newsletter' | 'promo';
  variant?: ButtonVariant;
}

export interface NavChildItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href?: string;
  external?: boolean;
  children?: NavChildItem[];
}

export interface SocialLink {
  platform: 'facebook' | 'x' | 'instagram' | 'yelp';
  label: string;
  href: string;
}

export interface BusinessHours {
  days: string;
  hours: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    subtitle: string;
    tagline: string;
    establishedYear: number;
  };
  seo: {
    titleTemplate: string;
    defaultTitle: string;
    defaultDescription: string;
    siteUrl: string;
    locale: string;
    priceRange: string;
    cuisine: string[];
  };
  a11y: {
    skipToContentLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    closeModalLabel: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    footerNavLabel: string;
    socialNavLabel: string;
  };
  contact: {
    street: string;
    cityStateZip: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    directionsUrl: string;
    mapEmbedUrl: string;
    hours: BusinessHours[];
  };
  socials: SocialLink[];
  externalIntegrations: {
    pickupUrl: string;
    deliveryUrl: string;
    privateDiningUrl: string;
  };
  footer: {
    editorialNote: string;
    visitLabel: string;
    hoursLabel: string;
    exploreLabel: string;
    copyrightText: string;
    newsletterCta: CtaAction;
  };
}

export interface NavigationConfig {
  main: NavItem[];
  headerCta: CtaAction;
  footerLinks: NavChildItem[];
  mobileBarActions: CtaAction[];
}

export interface HeroSlide {
  image: ImageMetadata;
  alt: string;
  caption?: string;
}

export interface HeroCarouselData {
  regionLabel: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  scrollCueLabel: string;
  actions: CtaAction[];
  prevLabel: string;
  nextLabel: string;
  pauseLabel: string;
  playLabel: string;
  slides: HeroSlide[];
}

export interface EditorialTickerData {
  ariaLabel: string;
  items: string[];
}

export interface EditorialIntroData {
  scriptHeading: string;
  uppercaseSubtitle: string;
  description?: string;
}

export interface AwardItem {
  organization: string;
  title: string;
  year: string;
}

export interface AwardsStripData {
  ariaLabel: string;
  items: AwardItem[];
}

export interface SocialConnectData {
  heading: string;
}

export interface NewsletterBannerData {
  heading: string;
  subtitle?: string;
  cta: CtaAction;
}

export interface NewsletterModalData {
  title: string;
  description: string;
  firstNameLabel: string;
  lastNameLabel: string;
  emailLabel: string;
  submitLabel: string;
  successMessage: string;
  disclaimer: string;
}

export interface ReservationModalData {
  title: string;
  subtitle: string;
  partySizeLabel: string;
  partySizes: string[];
  dateLabel: string;
  timeLabel: string;
  timeSlots: string[];
  submitLabel: string;
  successMessage: string;
  disclaimer: string;
}

export interface CredentialItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface CredentialsStripData {
  ariaLabel: string;
  items: CredentialItem[];
}

export interface DiningMomentItem {
  id: string;
  label: string;
  hours: string;
  atmosphere: string;
  dishLabel: string;
  dishName: string;
  dishNote: string;
  pourLabel: string;
  pourName: string;
  image: ImageMetadata;
  imageAlt: string;
  ctaLabel: string;
}

export interface DiningMomentsData {
  eyebrow: string;
  heading: string;
  subtitle: string;
  menuCtaLabel: string;
  moments: DiningMomentItem[];
}

export interface HomePageData {
  hero: HeroCarouselData;
  ticker: EditorialTickerData;
  intro: EditorialIntroData;
  credentials: CredentialsStripData;
  diningMoments: DiningMomentsData;
  privateDining: SplitFeatureData;
  menus: SplitFeatureData;
  orderOnline: OverlayBannerData;
  awards: AwardsStripData;
  socialConnect: SocialConnectData;
  newsletter: NewsletterBannerData;
  promoModal: PromoModalData;
}

export interface SplitFeatureData {
  id: string;
  eyebrow?: string;
  heading: string;
  headingStyle: 'script' | 'sans';
  transitionHeadingName?: string;
  description: string;
  cta: CtaAction;
  image: ImageMetadata;
  imageAlt: string;
  mediaPosition: 'left' | 'right';
  surface: 'surface' | 'accent';
}

export interface OverlayBannerData {
  heading: string;
  description?: string;
  image: ImageMetadata;
  imageAlt: string;
  actions: CtaAction[];
}

export interface PromoModalData {
  enabled: boolean;
  storageKey: string;
  eyebrow: string;
  highlight: string;
  subtitle: string;
  description: string;
  note?: string;
  cta: CtaAction;
  image?: ImageMetadata;
  imageAlt?: string;
}

export type DietaryTag = 'gluten-free' | 'vegetarian' | 'vegan' | 'spicy' | 'house-favorite';

export interface MenuItem {
  name: string;
  description?: string;
  price?: string;
  tags?: DietaryTag[];
  region?: string;
  story?: string;
  pairing?: string;
  intensity?: 1 | 2 | 3 | 4 | 5;
  image?: ImageMetadata;
  imageAlt?: string;
}

export interface MenuCategory {
  title: string;
  note?: string;
  fallbackImage?: ImageMetadata;
  fallbackImageAlt?: string;
  items: MenuItem[];
}

export interface MenuTab {
  id: string;
  label: string;
  subtitle?: string;
  categories: MenuCategory[];
}

export interface PageHeaderData {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export interface MenuFilterOption {
  id: 'all' | DietaryTag;
  label: string;
}

export interface MenuShowcaseLabels {
  eyebrow: string;
  hint: string;
  storyLabel: string;
  pairingLabel: string;
  intensityLabel: string;
  reserveCtaLabel: string;
  closePreviewLabel: string;
  previewBadgeLabel: string;
}

export interface MenuPageData {
  header: PageHeaderData;
  showcase: MenuShowcaseLabels;
  filterLabel: string;
  emptyFilterMessage: string;
  dietaryLabels: Record<DietaryTag, string>;
  filters: MenuFilterOption[];
  tabs: MenuTab[];
  footerNote: string;
}

export interface EditorialCardItem {
  eyebrow?: string;
  title: string;
  meta?: string;
  description: string;
  cta?: CtaAction;
}

export interface EditorialGridData {
  id?: string;
  heading?: string;
  subheading?: string;
  columns?: 2 | 3;
  surface?: Extract<SurfaceVariant, 'surface' | 'elevated'>;
  items: EditorialCardItem[];
}

export interface FormFieldOption {
  value: string;
  label: string;
}

export interface FormFieldConfig {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'date' | 'select' | 'textarea';
  placeholder?: string;
  required?: boolean;
  halfWidth?: boolean;
  options?: FormFieldOption[];
}

export interface InteractiveFormData {
  id: string;
  heading: string;
  description?: string;
  amountOptions?: string[];
  amountFieldName?: string;
  amountLabel?: string;
  fields: FormFieldConfig[];
  submitLabel: string;
  successMessage: string;
  note?: string;
}

export interface LocationPageData {
  header: PageHeaderData;
  addressLabel: string;
  hoursLabel: string;
  contactLabel: string;
  directionsCtaLabel: string;
  yelpCtaLabel: string;
  mapFallbackTitle: string;
  mapFallbackDescription: string;
  parkingNote: string;
}

export interface EventsPageData {
  header: PageHeaderData;
  emptyMessage: string;
  rsvpLabel: string;
  privateEventsCta: {
    heading: string;
    description: string;
    cta: CtaAction;
  };
}

export interface YelpReviewItem {
  id: string;
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  excerpt: string;
  url: string;
  timeCreated: string;
}

export interface YelpConfig {
  /** Set to true once the restaurant's live Yelp profile / Guest Manager details are added */
  configured: boolean;
  businessName: string;
  businessUrl: string;
  businessId: string;
  ratingSummary: {
    rating: number;
    reviewCount: number;
    label: string;
  };
  reservations: {
    mode: 'yelp-guest-manager' | 'external-link' | 'custom-form';
    bookingUrl: string;
    embedIframeUrl: string;
    ctaLabel: string;
  };
  reviews: {
    enabled: boolean;
    heading: string;
    subtitle: string;
    ctaLabel: string;
    mode: 'embed' | 'widget' | 'api';
    widgetEmbedHtml: string;
    fallbackReviews: YelpReviewItem[];
  };
}
