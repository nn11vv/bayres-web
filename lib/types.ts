export type Locale = "es" | "en";

export type ServiceCategory = "core" | "secondary";

export type ServiceSlug =
  | "persianas"
  | "mosquiteras"
  | "aire-acondicionado"
  | "electricidad";

export interface LocalizedSlug {
  es: string;
  en: string;
}

export interface Service {
  id: ServiceSlug;
  slug: LocalizedSlug;
  /**
   * Descriptive top-level path per locale (e.g. "persianas-alicante").
   * When set, it is the public URL: next.config rewrites it onto
   * /{locale}/servicios/{slug} and 301-redirects the old path to it.
   */
  path?: LocalizedSlug;
  category: ServiceCategory;
  available: boolean;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export type ZoneSlug =
  | "alicante"
  | "san-vicente-del-raspeig"
  | "san-juan-de-alicante"
  | "playa-san-juan"
  | "el-campello"
  | "mutxamel"
  | "busot"
  | "villajoyosa"
  | "benidorm"
  | "javea"
  | "altea";

export interface Location {
  slug: ZoneSlug;
  priority: number;
  extended: boolean;
  coordinates: Coordinates;
}

export interface HomeContent {
  hero: {
    badge: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    ctaWhatsApp: string;
    ctaForm: string;
    trustPills: string[];
  };
  stats: {
    value: number;
    /** Decimal places to keep when formatting the count-up (default 0). */
    decimals?: number;
    suffix: string;
    label: string;
  }[];
  services: {
    label: string;
    title: string;
    subtitle: string;
    secondaryLabel: string;
  };
  whyUs: {
    label: string;
    title: string;
    subtitle: string;
    pillars: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
  reviews: {
    label: string;
    title: string;
    subtitle: string;
    ctaViewAll: string;
  };
  zones: {
    label: string;
    title: string;
    subtitle: string;
    regular: { badge: string; title: string };
    onRequest: { badge: string; title: string };
    /** Secondary line under the regular-area pills (neighbourhoods). */
    neighbourhoodsNote: string;
  };
  contact: {
    label: string;
    title: string;
    subtitle: string;
    formTitle: string;
    formSubtitle: string;
  };
}

export interface ServiceContent {
  slug: ServiceSlug;
  icon: string;
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
}

export interface ReviewContent {
  name: string;
  flag: string;
  stars: number;
  text: string;
  source: string;
}

export interface ZoneContent {
  slug: ZoneSlug;
  name: string;
  description: string;
  coordinates: Coordinates;
}

export interface ZoneDetailContent {
  name: string;
  slug: ZoneSlug;
  /**
   * Page <title> (the root layout appends " | Persianas Bayres") and meta
   * description; also used for Open Graph and Twitter. Optional: on-request
   * zones fall back to the generic copy built in the page.
   */
  seo?: {
    title: string;
    description: string;
  };
  hero: {
    title: string;
    badge: string;
  };
  /** Short line under the zone name on cards (/zonas and "nearby"). */
  summary: string;
  intro: string;
  localContext: {
    title: string;
    points: string[];
  };
  servicesOffered: {
    /** Rendered with the site's ServiceIcon (static). */
    icon: ServiceSlug;
    title: string;
    description: string;
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
  cta: {
    title: string;
    subtitle: string;
  };
}

export interface ServiceFaqContent {
  slug: ServiceSlug;
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface NavContent {
  menu: NavItem[];
  ctaWhatsApp: string;
  footer: {
    legalNotice: string;
    privacy: string;
    cookies: string;
  };
  social: {
    facebook: string;
    instagram: string;
  };
}

export interface BusinessInfo {
  name: string;
  legalName: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  coordinates: Coordinates;
  team: string[];
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
    googleBusiness?: string;
  };
  reviews: {
    count: number;
    rating: number;
    source: string;
  };
}

export interface GalleryPhoto {
  /** Public path under /fotos (optimised WebP, no metadata). */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position for the cropped 4:3 tile (default: center). */
  objectPosition?: string;
  /** Service pages that also show this photo. */
  services?: ServiceSlug[];
  /** Shown in the home gallery (default true). */
  home?: boolean;
}

export interface GalleryVideo {
  /** Public path under /videos (H.264 MP4, no audio, no metadata). */
  src: string;
  /** WebP poster, same frame size as the video. */
  poster: string;
  width: number;
  height: number;
  /** Accessible description of what the clip shows. */
  label: string;
  /** Service pages that also show this video. */
  services?: ServiceSlug[];
}

export interface GalleryContent {
  label: string;
  title: string;
  subtitle: string;
  /** Heading for the photo strip on service pages. */
  serviceTitle: string;
  photos: GalleryPhoto[];
  /** Home gallery: shown after the photos (see components/home/Gallery). */
  videos: GalleryVideo[];
}
