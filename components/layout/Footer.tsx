import Link from "next/link";
import { LogoLockup } from "@/components/ui/Logo";
import type { Locale } from "@/lib/types";
import { SITE } from "@/lib/constants";

// Policy/social links are placeholders — real copy lands with the
// content pass.
export default function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();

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
          <Link href="#" className="transition-colors duration-200 hover:text-white">
            Política de privacidad
          </Link>
          <Link href="#" className="transition-colors duration-200 hover:text-white">
            Términos y condiciones
          </Link>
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
        © {year} Persianas Bayres. Todos los derechos reservados.
      </div>
    </footer>
  );
}
