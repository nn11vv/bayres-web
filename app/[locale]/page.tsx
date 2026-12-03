import type { Metadata } from "next";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import { SITE } from "@/lib/constants";
import Hero from "@/components/home/Hero";
import StatsBand from "@/components/home/StatsBand";
import Services from "@/components/home/Services";
import WhyUs from "@/components/home/WhyUs";
import Gallery from "@/components/home/Gallery";
import Reviews from "@/components/home/Reviews";
import Zones from "@/components/home/Zones";
import Contact from "@/components/home/Contact";
import SchemaLocalBusiness from "@/components/seo/SchemaLocalBusiness";

const META = {
  es: {
    title: "Reparación de persianas en Alicante | Persianas Bayres",
    description:
      "Reparación de persianas en Alicante, San Vicente del Raspeig, San Juan, El Campello y Mutxamel. También instalación, motorización y mosquiteras a medida. +200 reseñas 5⭐.",
  },
  en: {
    title: "Blind Repair in Alicante | Persianas Bayres",
    description:
      "Blind repair in and around Alicante, on the Costa Blanca: San Vicente del Raspeig, San Juan, El Campello and Mutxamel. Fly screens too. +200 five-star reviews. English spoken.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const current = META[locale];

  return {
    title: { absolute: current.title },
    description: current.description,
    alternates: {
      canonical: `${SITE.domain}/${locale}`,
      languages: {
        "es-ES": `${SITE.domain}/es`,
        "en-GB": `${SITE.domain}/en`,
        "x-default": `${SITE.domain}/es`,
      },
    },
    openGraph: {
      title: current.title,
      description: current.description,
      url: `${SITE.domain}/${locale}`,
      locale: locale === "en" ? "en_GB" : "es_ES",
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  return (
    <main>
      <SchemaLocalBusiness locale={locale} />
      <Hero locale={locale} />
      <StatsBand locale={locale} />
      <Services locale={locale} />
      <WhyUs locale={locale} />
      <Gallery locale={locale} />
      <Reviews locale={locale} />
      <Zones locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
