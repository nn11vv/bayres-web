"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CONSENT_OPEN_EVENT,
  saveConsent,
  trackWhatsAppClick,
  type WhatsAppLocation,
} from "@/lib/analytics";
import { useConsent } from "@/lib/useConsent";
import type { Locale } from "@/lib/types";

const COPY: Record<Locale, {
  title: string;
  body: string;
  policy: string;
  accept: string;
  reject: string;
}> = {
  es: {
    title: "Cookies",
    body: "Usamos cookies de Google para analítica y para medir nuestros anuncios. Solo se activan si las aceptas. Puedes cambiar tu elección cuando quieras desde «Preferencias de cookies», al pie de la página.",
    policy: "Política de cookies",
    accept: "Aceptar",
    reject: "Rechazar",
  },
  en: {
    title: "Cookies",
    body: "We use Google cookies for analytics and to measure our ads. They're only set if you accept. You can change your choice anytime from “Cookie preferences” at the bottom of the page.",
    policy: "Cookie policy",
    accept: "Accept",
    reject: "Reject",
  },
};

const WHATSAPP_LOCATIONS: WhatsAppLocation[] = ["hero", "header", "footer", "form", "flotante", "cta"];

// Rendered only when NEXT_PUBLIC_GA_ID is set (app/[locale]/layout.tsx).
export default function CookieConsent({ locale }: { locale: Locale }) {
  const choice = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  // One delegated listener for every WhatsApp CTA (they're server
  // components): each <a> carries data-wa-ubicacion / data-wa-numero.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[data-wa-ubicacion]");
      if (!link) return;
      const ubicacion = link.dataset.waUbicacion as WhatsAppLocation;
      if (!WHATSAPP_LOCATIONS.includes(ubicacion)) return;
      trackWhatsAppClick({
        locale,
        numero: link.dataset.waNumero === "en" ? "en" : "es",
        ubicacion,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [locale]);

  if (choice === "pending" || (choice !== null && !reopened)) return null;

  const copy = COPY[locale];
  const decide = (value: "granted" | "denied") => {
    saveConsent(value);
    setReopened(false);
  };
  const buttonClass =
    "flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-bright";

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-white/10 bg-dark/95 p-5 text-white shadow-2xl backdrop-blur sm:bottom-6"
    >
      <p id="cookie-consent-title" className="font-heading text-lg">
        {copy.title}
      </p>
      <p className="mt-1 text-sm text-white/70">
        {copy.body}{" "}
        <Link
          href={`/${locale}/cookies`}
          className="underline underline-offset-2 transition-colors hover:text-white"
        >
          {copy.policy}
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => decide("denied")} className={buttonClass}>
          {copy.reject}
        </button>
        <button type="button" onClick={() => decide("granted")} className={buttonClass}>
          {copy.accept}
        </button>
      </div>
    </div>
  );
}
