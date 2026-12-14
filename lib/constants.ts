import type { BusinessInfo, Locale, Location, Service, ServiceSlug, ZoneSlug } from "./types";

// Single number for calls and WhatsApp, in both locales — there is no
// separate English line anymore.
export const TELEFONO_ES = "+34 695 266 981";
export const TELEFONO_EN = "+34 695 266 981";

export const WHATSAPP_ES = "https://wa.me/34695266981";
export const WHATSAPP_EN = "https://wa.me/34695266981";

export const DOMAIN = "https://persianasbayres.com";

// Order drives the home pills and /zonas cards (components/home/Zones.tsx,
// app/[locale]/zonas/page.tsx) and the "otras zonas cercanas" picks on
// each zone page. extended: false = group 1 "zona de servicio habitual";
// extended: true = group 2 "bajo consulta".
export const LOCATIONS: Location[] = [
  {
    slug: "alicante",
    priority: 1,
    extended: false,
    coordinates: { lat: 38.3452, lng: -0.481 },
  },
  {
    // TODO: coordinates are approximate — confirm before relying on them
    // for anything beyond the zone page's generic areaServed schema.
    slug: "san-vicente-del-raspeig",
    priority: 2,
    extended: false,
    coordinates: { lat: 38.3958, lng: -0.5262 },
  },
  {
    // TODO: coordinates are approximate — confirm before relying on them
    // for anything beyond the zone page's generic areaServed schema.
    slug: "san-juan-de-alicante",
    priority: 3,
    extended: false,
    coordinates: { lat: 38.3985, lng: -0.4453 },
  },
  {
    slug: "playa-san-juan",
    priority: 4,
    extended: false,
    coordinates: { lat: 38.3653, lng: -0.4093 },
  },
  {
    slug: "el-campello",
    priority: 5,
    extended: false,
    coordinates: { lat: 38.4272, lng: -0.3908 },
  },
  {
    slug: "mutxamel",
    priority: 6,
    extended: false,
    coordinates: { lat: 38.4089, lng: -0.4744 },
  },
  {
    slug: "busot",
    priority: 7,
    extended: false,
    coordinates: { lat: 38.4344, lng: -0.4394 },
  },
  {
    slug: "villajoyosa",
    priority: 8,
    extended: false,
    coordinates: { lat: 38.5077, lng: -0.2337 },
  },
  // Group 2 — "bajo consulta" / "on request". Benidorm keeps its page
  // and URL but is no longer part of the regular service area.
  {
    slug: "benidorm",
    priority: 9,
    extended: true,
    coordinates: { lat: 38.5411, lng: -0.1225 },
  },
  {
    slug: "altea",
    priority: 10,
    extended: true,
    coordinates: { lat: 38.5989, lng: -0.0517 },
  },
  {
    slug: "javea",
    priority: 11,
    extended: true,
    coordinates: { lat: 38.7897, lng: 0.1611 },
  },
];

// Neighbourhoods named inside their parent municipality's page/card (no
// pages or pills of their own). Proper nouns, same in both locales.
export const NEIGHBOURHOODS: Partial<Record<ZoneSlug, string[]>> = {
  alicante: ["Villafranqueza", "La Albufereta", "Cabo de las Huertas"],
  mutxamel: ["Bonalba"],
  "el-campello": ["Coveta Fumà", "Fabraquer"],
};

// Municipality display names for schema.org areaServed (group 1 only).
export const REGULAR_AREA_NAMES: Record<Exclude<ZoneSlug, "benidorm" | "altea" | "javea">, string> = {
  alicante: "Alicante",
  "san-vicente-del-raspeig": "San Vicente del Raspeig",
  "san-juan-de-alicante": "San Juan de Alicante",
  "playa-san-juan": "Playa de San Juan",
  "el-campello": "El Campello",
  mutxamel: "Mutxamel",
  busot: "Busot",
  villajoyosa: "Villajoyosa",
};

// "Otras zonas cercanas" on each regular-area page, in this order.
// On-request zones are not listed here and fall back to the other
// on-request towns (see app/[locale]/zonas/[zona]/page.tsx).
export const NEARBY_ZONES: Partial<Record<ZoneSlug, ZoneSlug[]>> = {
  alicante: ["san-vicente-del-raspeig", "san-juan-de-alicante", "playa-san-juan"],
  "san-vicente-del-raspeig": ["alicante", "san-juan-de-alicante", "mutxamel"],
  "san-juan-de-alicante": ["mutxamel", "playa-san-juan", "el-campello"],
  "playa-san-juan": ["san-juan-de-alicante", "el-campello", "alicante"],
  "el-campello": ["playa-san-juan", "mutxamel", "villajoyosa"],
  mutxamel: ["san-juan-de-alicante", "busot", "alicante"],
  busot: ["mutxamel", "el-campello", "alicante"],
  villajoyosa: ["el-campello", "playa-san-juan", "san-juan-de-alicante"],
};

// Service URL slugs are per-locale so /en/servicios/* can carry its own
// English paths (e.g. for Ads landing pages) independent of the Spanish
// ones. `id` stays the stable identifier used to look up content
// (content/{locale}/services.ts etc.) and never changes with locale.
export const SERVICES: Service[] = [
  {
    id: "persianas",
    slug: { es: "persianas", en: "blinds" },
    path: { es: "persianas-alicante", en: "blinds-alicante" },
    category: "core",
    available: true,
  },
  {
    id: "mosquiteras",
    slug: { es: "mosquiteras", en: "fly-screens" },
    path: { es: "mosquiteras-alicante", en: "fly-screens-alicante" },
    category: "core",
    available: true,
  },
  {
    id: "aire-acondicionado",
    slug: { es: "aire-acondicionado", en: "air-conditioning" },
    category: "secondary",
    available: false,
  },
  {
    id: "electricidad",
    slug: { es: "electricidad", en: "home-electrics" },
    category: "secondary",
    available: false,
  },
];

// `available: false` hides a service from the whole public site: home
// cards, /servicios hub, its own page (301 to the hub, see
// unavailableServiceRedirects), sitemap, AppointmentForm selector and the
// /api/citas validator. Its content (content/{locale}/services.ts, FAQ,
// SEO titles) and animated icons stay in place so it can be switched back
// on by flipping the flag.
export function isServiceAvailable(id: ServiceSlug): boolean {
  return SERVICES.find((entry) => entry.id === id)?.available ?? false;
}

export const AVAILABLE_SERVICES: Service[] = SERVICES.filter((service) => service.available);

// Filters a content list (keyed by `slug` = stable service id) down to
// the services currently offered.
export function onlyAvailable<T extends { slug: ServiceSlug }>(list: T[]): T[] {
  return list.filter((entry) => isServiceAvailable(entry.slug));
}

// 301s from every public URL of a hidden service to the /servicios hub —
// consumed by next.config.ts.
export function unavailableServiceRedirects(): { source: string; destination: string }[] {
  const locales: Locale[] = ["es", "en"];
  return SERVICES.filter((service) => !service.available).flatMap((service) =>
    locales.map((locale) => ({
      source: servicePath(service.id, locale),
      destination: `/${locale}/servicios`,
    })),
  );
}

// Resolves the URL slug for a service, in a given locale, from its
// stable content id (content/{locale}/services.ts `slug` field, which
// stays the Spanish id in both locales).
export function serviceSlugFor(id: ServiceSlug, locale: Locale): string {
  const service = SERVICES.find((entry) => entry.id === id);
  return service ? service.slug[locale] : id;
}

// Public, locale-prefixed path of a service page — the ONLY way URLs to
// service pages should be built (links, canonical, hreflang, sitemap,
// schema). Services with a descriptive `path` live at /{locale}/{path};
// the rest stay under /{locale}/servicios/{slug}.
export function servicePath(id: ServiceSlug, locale: Locale): string {
  const service = SERVICES.find((entry) => entry.id === id);
  if (!service) return `/${locale}/servicios/${id}`;
  return service.path
    ? `/${locale}/${service.path[locale]}`
    : `/${locale}/servicios/${service.slug[locale]}`;
}

// Equivalent page in another locale for the language switcher: service
// pages have per-locale paths, everything else only swaps the prefix.
export function localizedPathFor(pathname: string, target: Locale): string {
  const locales: Locale[] = ["es", "en"];
  for (const service of SERVICES) {
    if (locales.some((locale) => servicePath(service.id, locale) === pathname)) {
      return servicePath(service.id, target);
    }
  }
  const rest = pathname.split("/").slice(2).join("/");
  return `/${target}${rest ? `/${rest}` : ""}`;
}

// Internal route (app/[locale]/servicios/[slug]) behind each descriptive
// path — consumed by next.config.ts to build rewrites + 301 redirects.
export function serviceRouteAliases(): { publicPath: string; internalPath: string }[] {
  const locales: Locale[] = ["es", "en"];
  return SERVICES.flatMap((service) =>
    service.path
      ? locales.map((locale) => ({
          publicPath: `/${locale}/${service.path![locale]}`,
          internalPath: `/${locale}/servicios/${service.slug[locale]}`,
        }))
      : [],
  );
}

// Resolves a service definition from a locale-specific URL slug — the
// inverse lookup used by app/[locale]/servicios/[slug]/page.tsx.
export function serviceByLocaleSlug(
  locale: Locale,
  slug: string,
): Service | undefined {
  return SERVICES.find((entry) => entry.slug[locale] === slug);
}

export const SITE = {
  domain: DOMAIN,
  name: "Persianas Bayres",
  legalName: "Persianas Bayres",
  founder: "Julián",
  team: ["Julián", "Juan", "Brisa"],
  location: {
    city: "Mutxamel",
    region: "Alicante",
    country: "España",
    countryCode: "ES",
    lat: 38.4354894,
    lng: -0.4322725,
  },
  phones: {
    es: TELEFONO_ES,
    en: TELEFONO_EN,
  },
  whatsapp: {
    es: WHATSAPP_ES,
    en: WHATSAPP_EN,
  },
  email: "persianasbayres@gmail.com",
  social: {
    // Google Business Profile "Persianas Bayres | Persianista en Alicante"
    // (verified). Used for reviews CTA, footer, contact and schema.org.
    google: "https://maps.app.goo.gl/bun9MMmWdyqDrgrt7",
  },
  reviews: {
    count: 200,
    average: 5.0,
    platform: "Google",
  },
} as const;

export const BUSINESS_INFO: BusinessInfo = {
  name: "Persianas Bayres",
  legalName: "Persianas Bayres",
  address: {
    street: "",
    city: "Mutxamel",
    province: "Alicante",
    postalCode: "03110",
    country: "ES",
  },
  coordinates: { lat: 38.4089, lng: -0.4744 },
  team: ["Julián", "Juan", "Brisa"],
  hours: {
    weekdays: "09:00-14:00, 16:00-19:00",
    saturday: "09:00-13:00",
    sunday: "Cerrado",
  },
  social: {},
  reviews: {
    count: 203,
    rating: 5,
    source: "Google",
  },
};
