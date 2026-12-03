import { SITE, NEIGHBOURHOODS, REGULAR_AREA_NAMES } from "@/lib/constants";
import type { Locale } from "@/lib/types";

type Props = {
  locale: Locale;
  areaServed?: string[];
  /** Neighbourhoods inside the areaServed municipality (zone pages). */
  neighbourhoods?: string[];
};

// Regular service area only (group 1) — "bajo consulta" towns are not
// advertised as served areas.
const DEFAULT_AREA = Object.values(REGULAR_AREA_NAMES);
const DEFAULT_NEIGHBOURHOODS = Object.values(NEIGHBOURHOODS).flat();

export default function SchemaLocalBusiness({ locale, areaServed, neighbourhoods }: Props) {
  const places = areaServed ?? DEFAULT_AREA;
  const subPlaces = areaServed ? (neighbourhoods ?? []) : DEFAULT_NEIGHBOURHOODS;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE.domain}/#business`,
    name: SITE.name,
    legalName: SITE.legalName,
    description:
      locale === "es"
        ? "Empresa familiar en Alicante especializada en reparación e instalación de persianas y mosquiteras. Más de 30 años de oficio desde Buenos Aires, en Alicante desde 2023."
        : "Family-run business in Alicante specialising in blind and fly screen repair and installation. Over 30 years of craft from Buenos Aires, in Alicante since 2023.",
    url: `${SITE.domain}/${locale}`,
    telephone: locale === "es" ? SITE.phones.es : SITE.phones.en,
    email: SITE.email,
    priceRange: "€€",
    image: `${SITE.domain}/og-images/og-default.png`,
    logo: `${SITE.domain}/logo/Logo_alternativo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.location.lat,
      longitude: SITE.location.lng,
    },
    areaServed: [
      ...places.map((name) => ({ "@type": "City", name })),
      ...subPlaces.map((name) => ({ "@type": "Place", name })),
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.reviews.average,
      reviewCount: SITE.reviews.count,
      bestRating: 5,
      worstRating: 1,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [SITE.social.google],
    hasMap: SITE.social.google,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
