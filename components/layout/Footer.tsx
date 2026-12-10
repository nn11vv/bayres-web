import Link from "next/link";
import { LogoLockup } from "@/components/ui/Logo";
import type { Locale, NavContent } from "@/lib/types";
import { SITE } from "@/lib/constants";
import { getContent } from "@/lib/i18n";
import CookiePreferencesLink from "@/components/analytics/CookiePreferencesLink";

const linkClass = "transition-colors duration-200 hover:text-white";

// Legal links go to app/[locale]/{aviso-legal,privacidad,cookies}.
// Facebook/Instagram are still placeholders.
export default async function Footer({
  locale,
  showCookiePreferences = false,
}: {
  locale: Locale;
  /** Only when analytics is configured — otherwise there's nothing to consent to. */
  showCookiePreferences?: boolean;
}) {
  const year = new Date().getFullYear();
  const { footer } = await getContent<NavContent>(locale, "nav");

  return (
    <footer className="border-t border-white/[0.06] bg-dark text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <Link href={`/${locale}`} className="shrink-0 opacity-80 transition-opacity hover:opacity-100">
          <LogoLockup
            variant="white"
            height={34}
            wrapperClassName="[--logo-h:30px] sm:[--logo-h:34px]"
          />
        </Link>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href={`/${locale}/aviso-legal`} className={linkClass}>
            {footer.legalNotice}
          </Link>
          <Link href={`/${locale}/privacidad`} className={linkClass}>
            {footer.privacy}
          </Link>
          <Link href={`/${locale}/cookies`} className={linkClass}>
            {footer.cookies}
          </Link>
          {showCookiePreferences && <CookiePreferencesLink locale={locale} />}
          <a
            href={SITE.social.google}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-white"
          >
            {locale === "es" ? "Ver en Google Maps" : "View on Google Maps"}
          </a>
          <Link href="#" className="transition-colors duration-200 hover:text-white">
            Facebook
          </Link>
          <Link href="#" className="transition-colors duration-200 hover:text-white">
            Instagram
          </Link>
        </div>
      </div>

      {/* Extra bottom room on mobile so the floating WhatsApp button
          (fixed bottom-4 right-4, 48px) never covers the last line. */}
      <div className="border-t border-white/[0.06] px-4 pb-20 pt-4 text-center text-xs sm:px-6 sm:pb-4">
        © {year} Persianas Bayres.{" "}
        {locale === "es" ? "Todos los derechos reservados." : "All rights reserved."}
      </div>
    </footer>
  );
}
