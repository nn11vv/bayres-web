import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/i18n";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import { SITE, LOCATIONS } from "@/lib/constants";
import type { HomeContent, Locale, ZoneDetailContent, ZoneSlug } from "@/lib/types";

const META = {
  es: {
    title: "Zonas de servicio en Alicante y alrededores",
    description:
      "Zonas de servicio de Persianas Bayres en Alicante y alrededores: Alicante, San Vicente del Raspeig, San Juan de Alicante, Playa de San Juan, El Campello, Mutxamel, Busot y Villajoyosa. Benidorm, Altea y Jávea, bajo consulta.",
  },
  en: {
    title: "Service areas in and around Alicante",
    description:
      "Persianas Bayres service areas in and around Alicante, on the Costa Blanca: Alicante, San Vicente del Raspeig, San Juan de Alicante, Playa de San Juan, El Campello, Mutxamel, Busot and Villajoyosa. Benidorm, Altea and Jávea on request.",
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
    title: current.title,
    description: current.description,
    alternates: {
      canonical: `${SITE.domain}/${locale}/zonas`,
      languages: {
        "es-ES": `${SITE.domain}/es/zonas`,
        "en-GB": `${SITE.domain}/en/zonas`,
        "x-default": `${SITE.domain}/es/zonas`,
      },
    },
    openGraph: {
      title: current.title,
      description: current.description,
      url: `${SITE.domain}/${locale}/zonas`,
      locale: locale === "en" ? "en_GB" : "es_ES",
    },
  };
}


export default async function ZonasPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const [zonesDetail, home] = await Promise.all([
    getContent<Record<ZoneSlug, ZoneDetailContent>>(locale, "zones-detail"),
    getContent<HomeContent>(locale, "home"),
  ]);
  const current = META[locale];

  const groups = [
    {
      key: "regular",
      copy: home.zones.regular,
      locations: LOCATIONS.filter((location) => !location.extended),
      badgeClass: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
      note: home.zones.neighbourhoodsNote,
    },
    {
      key: "on-request",
      copy: home.zones.onRequest,
      locations: LOCATIONS.filter((location) => location.extended),
      badgeClass: "border-orange-400/30 bg-orange-400/10 text-orange-300",
      note: undefined,
    },
  ];

  return (
    <main className="px-4 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="font-heading text-3xl text-white sm:text-4xl">
            {current.title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-white/70">{current.description}</p>
        </div>

        {groups.map((group) => (
          <section key={group.key} className="mt-14">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${group.badgeClass}`}
            >
              {group.copy.badge}
            </span>
            <h2 className="mt-3 font-heading text-2xl text-white">{group.copy.title}</h2>
            {group.note && <p className="mt-2 text-sm text-white/50">{group.note}</p>}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.locations.map((location) => {
                const zone = zonesDetail[location.slug];
                return (
                  <Link
                    key={location.slug}
                    href={`/${locale}/zonas/${location.slug}`}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/30"
                  >
                    <h3 className="font-heading text-xl text-white">{zone.name}</h3>
                    <p className="mt-2 text-sm text-white/70">{zone.hero.subtitle}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
