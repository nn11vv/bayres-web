"use client";

import Script from "next/script";
import { useConsent } from "@/lib/useConsent";

// Conservative setup (AEPD): gtag.js is not requested at all until the
// visitor accepts, so nothing reaches Google before consent. Consent Mode v2
// signals are still declared (default denied, then granted) because Google
// Ads reads them. If consent is later withdrawn, saveConsent() sends the
// "denied" update and clears the _ga cookies; on the next page load gtag.js
// is no longer requested.
export default function GoogleAnalytics({ gaId }: { gaId: string }) {
  const consent = useConsent();
  if (consent !== "granted") return null;

  const id = JSON.stringify(gaId);
  const inline = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('consent', 'update', {
  analytics_storage: 'granted',
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted'
});
gtag('js', new Date());
gtag('config', ${id});
`;

  return (
    <>
      <Script id="ga-consent-init" strategy="afterInteractive">
        {inline}
      </Script>
      <Script
        id="ga-gtag"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
    </>
  );
}
