"use client";

import { openConsentPreferences } from "@/lib/analytics";
import type { Locale } from "@/lib/types";

export default function CookiePreferencesLink({ locale }: { locale: Locale }) {
  return (
    <button
      type="button"
      onClick={openConsentPreferences}
      className="transition-colors duration-200 hover:text-white"
    >
      {locale === "es" ? "Preferencias de cookies" : "Cookie preferences"}
    </button>
  );
}
