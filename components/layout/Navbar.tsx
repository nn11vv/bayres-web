import Link from "next/link";
import { LogoLockup } from "@/components/ui/Logo";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import LangSwitcher from "@/components/layout/LangSwitcher";
import NavbarShell from "@/components/layout/NavbarShell";
import { getContent } from "@/lib/i18n";
import type { Locale, NavContent } from "@/lib/types";

export default async function Navbar({ locale }: { locale: Locale }) {
  const nav = await getContent<NavContent>(locale, "nav");

  return (
    <NavbarShell>
      <Link href={`/${locale}`} className="shrink-0">
        <LogoLockup
          variant="white"
          height={44}
          priority
          wrapperClassName="[--logo-h:30px] min-[414px]:[--logo-h:36px] sm:[--logo-h:44px]"
        />
      </Link>

      <div className="flex items-center gap-2 min-[390px]:gap-3 sm:gap-4">
        <LangSwitcher locale={locale} />
        <WhatsAppButton
          locale={locale}
          ubicacion="header"
          label={nav.ctaWhatsApp}
          shortLabel="WhatsApp"
          className="gap-1.5 whitespace-nowrap px-3 py-2 sm:gap-2 sm:px-5 sm:py-2.5 max-[389px]:[&_span]:sr-only"
        />
      </div>
    </NavbarShell>
  );
}
