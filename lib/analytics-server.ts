import "server-only";

// GA4 Measurement Protocol, server side. Disabled unless both
// NEXT_PUBLIC_GA_ID and GA_API_SECRET are set; callers must only use it
// when the visitor accepted cookies. Never throws: a GA outage or
// misconfiguration must not affect the form response or the email.

const MP_ENDPOINT = "https://www.google-analytics.com/mp/collect";
const MP_TIMEOUT_MS = 2000;

// Same shape as the client id GA keeps in the _ga cookie ("123.456").
const CLIENT_ID_PATTERN = /^\d{1,20}\.\d{1,20}$/;

// The _ga cookie can be missing even after consent (gtag.js still loading,
// blocked by an extension): a random id still records the conversion.
export function resolveClientId(candidate: unknown): string {
  return typeof candidate === "string" && CLIENT_ID_PATTERN.test(candidate)
    ? candidate
    : crypto.randomUUID();
}

// Only non-personal fields: never name, phone, email or address.
export async function sendCitaCompletada(event: {
  clientId: string;
  idioma: string;
  servicio: string;
  franja: string;
}): Promise<void> {
  const measurementId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const apiSecret = process.env.GA_API_SECRET?.trim();
  if (!measurementId || !apiSecret) return;

  const url = `${MP_ENDPOINT}?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: event.clientId,
        // Only called after "Aceptar", which grants every signal.
        consent: { ad_user_data: "GRANTED", ad_personalization: "GRANTED" },
        events: [
          {
            name: "cita_completada",
            params: {
              idioma: event.idioma,
              servicio: event.servicio,
              franja: event.franja,
              engagement_time_msec: 1,
            },
          },
        ],
      }),
      signal: AbortSignal.timeout(MP_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      console.warn(`[analytics] Measurement Protocol responded ${response.status}`);
    }
  } catch (error) {
    console.warn("[analytics] Measurement Protocol request failed:", error);
  }
}
