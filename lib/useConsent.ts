import { useSyncExternalStore } from "react";
import { CONSENT_CHANGE_EVENT, readConsent, type ConsentChoice } from "./analytics";

// Client components only. Kept out of lib/analytics.ts because server
// components import that module, and React's server build has no hooks.

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// "pending" on the server and during hydration: nothing consent-dependent
// renders (no banner flash, no gtag.js) until the stored choice is read.
const getServerSnapshot = () => "pending" as const;

export function useConsent(): ConsentChoice | null | "pending" {
  return useSyncExternalStore(subscribe, readConsent, getServerSnapshot);
}
