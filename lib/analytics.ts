// Client-side GA4 helpers. Everything here is a no-op when GA isn't
// configured (no NEXT_PUBLIC_GA_ID → gtag.js never loads → window.gtag is
// undefined) or when the visitor hasn't accepted cookies.

import type { Locale } from "./types";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConsentChoice = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "bayres-consent";
export const CONSENT_CHANGE_EVENT = "bayres:consent-change";
export const CONSENT_OPEN_EVENT = "bayres:consent-open";

// Only a G-XXXXXXX id is accepted: it's interpolated into an inline script.
export function getGaId(): string | null {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  return id && /^G-[A-Z0-9]+$/i.test(id) ? id : null;
}

// Fallback for when localStorage is unavailable (private mode, blocked
// storage): the choice then lasts until the page is reloaded.
let memoryConsent: ConsentChoice | null = null;

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "granted" || value === "denied") return value;
  } catch {
    // fall through to the in-memory choice
  }
  return memoryConsent;
}

export function hasAnalyticsConsent(): boolean {
  return typeof window !== "undefined" && readConsent() === "granted";
}

function consentState(choice: ConsentChoice) {
  return {
    analytics_storage: choice,
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  };
}

// GA sets _ga and _ga_<container> on the registrable domain; clear them
// when consent is withdrawn so a reject really leaves no GA cookies behind.
function deleteGaCookies(): void {
  const names = document.cookie
    .split(";")
    .map((part) => part.split("=")[0]?.trim())
    .filter((name): name is string => Boolean(name) && /^_ga(_|$)/.test(name));
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; path=/; max-age=0${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function saveConsent(choice: ConsentChoice): void {
  memoryConsent = choice;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage disabled: memoryConsent keeps the choice for this page.
  }
  window.gtag?.("consent", "update", consentState(choice));
  if (choice === "denied") deleteGaCookies();
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

export function openConsentPreferences(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

// "GA1.1.123456789.1700000000" → "123456789.1700000000". Null when there's
// no consent or no cookie yet: the server then uses a random id.
export function getGaClientId(): string | null {
  if (!hasAnalyticsConsent()) return null;
  try {
    const match = document.cookie.match(/(?:^|;\s*)_ga=GA\d\.\d+\.(\d+\.\d+)/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export type WhatsAppLocation = "hero" | "header" | "footer" | "form" | "flotante" | "cta";

export function trackWhatsAppClick(params: {
  locale: Locale;
  numero: Locale;
  ubicacion: WhatsAppLocation;
}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!hasAnalyticsConsent()) return;
  try {
    window.gtag("event", "click_whatsapp", params);
  } catch {
    // Never let analytics break navigation to WhatsApp.
  }
}
