import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import { LEGAL } from "@/lib/legal";
import type { Locale } from "@/lib/types";

// Shared shell for /aviso-legal, /privacidad and /cookies: same path in
// both locales, noindex and kept out of the sitemap.

export type LegalSlug = "aviso-legal" | "privacidad" | "cookies";

export const LEGAL_PAGE_TITLES: Record<LegalSlug, Record<Locale, string>> = {
  "aviso-legal": { es: "Aviso legal", en: "Legal notice" },
  privacidad: { es: "Política de privacidad", en: "Privacy policy" },
  cookies: { es: "Política de cookies", en: "Cookie policy" },
};

export function legalMetadata(slug: LegalSlug, locale: Locale, description: string): Metadata {
  return {
    title: LEGAL_PAGE_TITLES[slug][locale],
    description,
    alternates: {
      canonical: `${SITE.domain}/${locale}/${slug}`,
      languages: {
        "es-ES": `${SITE.domain}/es/${slug}`,
        "en-GB": `${SITE.domain}/en/${slug}`,
        "x-default": `${SITE.domain}/es/${slug}`,
      },
    },
    robots: { index: false, follow: true },
  };
}

export function LegalLink({ slug, locale }: { slug: LegalSlug; locale: Locale }) {
  return (
    <Link href={`/${locale}/${slug}`} className="text-white underline underline-offset-2">
      {LEGAL_PAGE_TITLES[slug][locale]}
    </Link>
  );
}

export function LegalEmail() {
  return (
    <a href={`mailto:${LEGAL.email}`} className="text-white underline underline-offset-2">
      {LEGAL.email}
    </a>
  );
}

export default function LegalPage({
  slug,
  locale,
  children,
}: {
  slug: LegalSlug;
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <main className="px-4 py-16 sm:px-6">
      <article className="mx-auto max-w-3xl text-white/70 [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:text-white [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-white [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        <h1 className="font-heading text-3xl text-white sm:text-4xl">
          {LEGAL_PAGE_TITLES[slug][locale]}
        </h1>
        <p className="!mt-2 text-sm text-white/50">
          {locale === "es" ? "Última actualización" : "Last updated"}: {LEGAL.fechaActualizacion}
        </p>
        {children}
      </article>
    </main>
  );
}
