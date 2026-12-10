import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ServiceIcon from "@/components/ui/ServiceIcons";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import FAQAccordion from "@/components/ui/FAQAccordion";
import PhotoGrid from "@/components/ui/PhotoGrid";
import VideoCard from "@/components/ui/VideoCard";
import RevealSection from "@/components/ui/RevealSection";
import SchemaService from "@/components/seo/SchemaService";
import SchemaFAQ from "@/components/seo/SchemaFAQ";
import SchemaBreadcrumb from "@/components/seo/SchemaBreadcrumb";
import { getContent } from "@/lib/i18n";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import {
  SITE,
  AVAILABLE_SERVICES,
  LOCATIONS,
  REGULAR_AREA_NAMES,
  serviceByLocaleSlug,
  servicePath,
} from "@/lib/constants";
import type {
  GalleryContent,
  Locale,
  ServiceContent,
  ServiceFaqContent,
  ServiceSlug,
} from "@/lib/types";

// Parent [locale] layout already generates one call of this per locale
// (es, en) and passes it in via params — each service then contributes
// its slug for that locale (e.g. "persianas" for es, "blinds" for en).
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  return AVAILABLE_SERVICES.map((service) => ({ slug: service.slug[locale] }));
}

const SEO_TITLE: Record<Locale, Record<ServiceSlug, string>> = {
  es: {
    persianas: "Reparación, instalación y motorización de persianas en Alicante",
    mosquiteras: "Mosquiteras a medida en Alicante | Fabricación e instalación",
    "aire-acondicionado": "Instalación de aire acondicionado en Alicante",
    electricidad: "Electricidad doméstica en Alicante",
  },
  en: {
    persianas: "Blind Repair, Installation & Motorisation in Alicante",
    mosquiteras: "Made-to-Measure Fly Screens in Alicante | Fabrication & Installation",
    "aire-acondicionado": "Air conditioning installation in Alicante",
    electricidad: "Small home electrics in Alicante",
  },
};

// Bookable services get a hand-written meta description aligned with
// their title and the regular service area; coming-soon services fall
// back to shortDescription + suffix.
const SEO_DESCRIPTION: Partial<Record<Locale, Partial<Record<ServiceSlug, string>>>> = {
  es: {
    persianas:
      "Reparación, instalación y motorización de persianas en Alicante, San Vicente del Raspeig, San Juan, El Campello y Mutxamel. Presupuesto sin compromiso. +200 reseñas 5⭐.",
    mosquiteras:
      "Mosquiteras a medida en Alicante: fabricación e instalación de plisadas, enrollables y fijas en San Vicente, San Juan, El Campello y Mutxamel. Presupuesto sin compromiso.",
  },
  en: {
    persianas:
      "Blind repair, installation and motorisation in Alicante, San Vicente del Raspeig, San Juan, El Campello and Mutxamel. No-obligation quote. +200 five-star reviews.",
    mosquiteras:
      "Made-to-measure fly screens in Alicante: pleated, roller and fixed, fabricated and installed in San Vicente, San Juan, El Campello and Mutxamel. No-obligation quote.",
  },
};

// Long SEO titles already carry the keyword + qualifier, so they skip the
// root " | Persianas Bayres" template (would push them past ~60 chars).
const ABSOLUTE_TITLE: ReadonlySet<ServiceSlug> = new Set(["persianas", "mosquiteras"]);

const SEO_DESCRIPTION_SUFFIX: Record<Locale, string> = {
  es: " +200 reseñas 5⭐. Presupuesto sin compromiso.",
  en: " +200 five-star reviews. English speaking team.",
};

// `slug` here is the URL slug (locale-specific: "blinds" for en,
// "persianas" for es) — content is keyed by the stable id instead, so we
// resolve the SERVICES definition first to get that id.
async function getService(
  locale: Locale,
  id: ServiceSlug,
): Promise<ServiceContent | undefined> {
  const services = await getContent<ServiceContent[]>(locale, "services");
  return services.find((service) => service.slug === id);
}

async function getServiceFaq(locale: Locale, id: ServiceSlug) {
  const all = await getContent<ServiceFaqContent[]>(locale, "services-faq");
  return all.find((entry) => entry.slug === id)?.faq ?? [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const definition = serviceByLocaleSlug(locale, slug);

  if (!definition) {
    return {};
  }

  const service = await getService(locale, definition.id);

  if (!service) {
    return {};
  }

  const title = SEO_TITLE[locale][definition.id];
  const description =
    SEO_DESCRIPTION[locale]?.[definition.id] ??
    `${service.shortDescription}${SEO_DESCRIPTION_SUFFIX[locale]}`;

  return {
    title: ABSOLUTE_TITLE.has(definition.id) ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `${SITE.domain}${servicePath(definition.id, locale)}`,
      languages: {
        "es-ES": `${SITE.domain}${servicePath(definition.id, "es")}`,
        "en-GB": `${SITE.domain}${servicePath(definition.id, "en")}`,
        "x-default": `${SITE.domain}${servicePath(definition.id, "es")}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE.domain}${servicePath(definition.id, locale)}`,
      locale: locale === "en" ? "en_GB" : "es_ES",
    },
  };
}

const LABELS = {
  es: {
    form: "Pedir presupuesto",
    breadcrumbHome: "Inicio",
    breadcrumbServices: "Servicios",
    howWeWork: "Cómo trabajamos",
    steps: [
      { title: "Cuéntanos tu problema", description: "Por WhatsApp, teléfono o formulario. Nos explicas qué ocurre o qué necesitas instalar." },
      { title: "Visita y diagnóstico", description: "Vamos, vemos la persiana, ventana o instalación en cuestión, y te explicamos qué hace falta." },
      { title: "Presupuesto claro", description: "Antes de tocar nada, sabes qué se va a hacer y cuánto cuesta. Sin sorpresas al final." },
      { title: "Trabajo", description: "Hacemos el trabajo acordado, con el cuidado de quien lleva 30 años haciendo esto." },
    ],
    zonesTitle: "En qué zonas ofrecemos este servicio",
    faqTitle: "Preguntas frecuentes",
  },
  en: {
    form: "Request a quote",
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    howWeWork: "How we work",
    steps: [
      { title: "Tell us about the problem", description: "By WhatsApp, phone or form. Explain what's happening or what you need installed." },
      { title: "Visit & diagnosis", description: "We come out, look at the blind, window or installation in question, and explain what's needed." },
      { title: "Clear quote", description: "Before touching anything, you know what will be done and what it costs. No surprises at the end." },
      { title: "The work", description: "We carry out the agreed job, with the care of someone who's been doing this for 30 years." },
    ],
    zonesTitle: "Where we offer this service",
    faqTitle: "Frequently asked questions",
  },
} as const;

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const definition = serviceByLocaleSlug(locale, slug);

  // Hidden services are 301'd to the hub in next.config.ts; this guard only
  // covers anything that slips past the redirect.
  if (!definition || !definition.available) {
    notFound();
  }

  const [service, faq, gallery] = await Promise.all([
    getService(locale, definition.id),
    getServiceFaq(locale, definition.id),
    getContent<GalleryContent>(locale, "gallery"),
  ]);
  const servicePhotos = gallery.photos.filter((photo) =>
    photo.services?.includes(definition.id),
  );
  const serviceVideos = gallery.videos.filter((video) =>
    video.services?.includes(definition.id),
  );

  if (!service) {
    notFound();
  }

  const labels = LABELS[locale];
  // H1 = SEO title for bookable services; "Main | Qualifier" renders the
  // qualifier as a smaller second line instead of a literal pipe.
  const [headingMain, headingSub] = ABSOLUTE_TITLE.has(definition.id)
    ? SEO_TITLE[locale][definition.id].split(" | ")
    : [service.title, undefined];
  const coreZones = LOCATIONS.filter((location) => !location.extended);

  return (
    <main>
      <SchemaService
        serviceName={service.title}
        description={service.longDescription}
        url={`${SITE.domain}${servicePath(definition.id, locale)}`}
      />
      {faq.length > 0 && <SchemaFAQ items={faq} />}
      <SchemaBreadcrumb
        items={[
          { name: labels.breadcrumbHome, url: `${SITE.domain}/${locale}` },
          { name: labels.breadcrumbServices, url: `${SITE.domain}/${locale}/servicios` },
          { name: service.title, url: `${SITE.domain}${servicePath(definition.id, locale)}` },
        ]}
      />

      <section className="bg-gradient-to-b from-primary/10 to-transparent px-4 pb-12 pt-24 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <ServiceIcon slug={service.slug} className="mx-auto h-16 w-16" />
          <h1 className="mt-5 font-heading text-4xl text-white sm:text-5xl">
            {headingMain}
            {headingSub && (
              <span className="mt-2 block text-2xl text-white/70 sm:text-3xl">
                {headingSub}
              </span>
            )}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            {service.longDescription}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              locale={locale}
              ubicacion="hero"
              className="justify-center px-6 py-3 text-base"
            />
            <Link
              href={`/${locale}/contacto`}
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-white/10"
            >
              {labels.form}
            </Link>
          </div>
        </div>
      </section>

      {/* Continues the hero: no top padding, otherwise hero pb + section pt
          stack into a ~190px gap on mobile. */}
      <section className="px-4 pb-24 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-3xl">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white/80"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {(servicePhotos.length > 0 || serviceVideos.length > 0) && (
        <section className="px-4 pb-24 sm:px-6 sm:pb-28">
          <RevealSection className="mx-auto max-w-5xl">
            <h2 className="text-center font-heading text-2xl text-white sm:text-3xl">
              {gallery.serviceTitle}
            </h2>
            {servicePhotos.length > 0 && (
              <PhotoGrid photos={servicePhotos} className="mt-8" />
            )}
            {serviceVideos.length > 0 && (
              <div className="mt-8 flex flex-wrap justify-center gap-5">
                {serviceVideos.map((video) => (
                  <VideoCard
                    key={video.src}
                    video={video}
                    locale={locale}
                    className="aspect-[9/16] w-full max-w-xs"
                  />
                ))}
              </div>
            )}
          </RevealSection>
        </section>
      )}

      <section className="px-4 py-24 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-heading text-2xl text-white sm:text-3xl">
            {labels.howWeWork}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {labels.steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/30"
              >
                <span className="font-heading text-2xl text-primary-bright">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-medium text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-white/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-2xl text-white sm:text-3xl">
            {labels.zonesTitle}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {coreZones.map((location) => (
              <Link
                key={location.slug}
                href={`/${locale}/zonas/${location.slug}`}
                className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-sm text-white/80 transition-colors hover:border-primary/30 hover:bg-white/5"
              >
                {REGULAR_AREA_NAMES[location.slug as keyof typeof REGULAR_AREA_NAMES]}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {faq.length > 0 && (
        <section className="px-4 py-24 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-heading text-2xl text-white sm:text-3xl">
              {labels.faqTitle}
            </h2>
            <div className="mt-8">
              <FAQAccordion items={faq} />
            </div>
          </div>
        </section>
      )}

      <section className="px-4 py-24 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-gradient-to-br from-primary/20 to-transparent p-10 text-center">
          <h2 className="font-heading text-3xl text-white sm:text-4xl">
            {service.title}
          </h2>
          <p className="mt-3 text-white/80">{service.shortDescription}</p>
          <div className="mt-8 flex justify-center">
            <WhatsAppButton
              locale={locale}
              ubicacion="cta"
              className="justify-center px-6 py-3 text-base"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
