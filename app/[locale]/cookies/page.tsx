import type { Metadata } from "next";
import CookiePreferencesLink from "@/components/analytics/CookiePreferencesLink";
import LegalPage, { LegalEmail, LegalLink, legalMetadata } from "@/components/legal/LegalPage";
import { getGaId } from "@/lib/analytics";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import { LEGAL } from "@/lib/legal";
import type { Locale } from "@/lib/types";

// Cookie policy linked from the consent banner and the footer. Keep the
// tables in sync with what the site really sets (lib/analytics.ts,
// components/analytics/*, LangSwitcher's NEXT_LOCALE). Owner data:
// lib/legal.ts.

interface CookieRow {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
}

const COPY: Record<
  Locale,
  {
    description: string;
    intro: string[];
    tableTitle: string;
    columns: [string, string, string, string];
    technical: { title: string; text: string; rows: CookieRow[] };
    analytics: { title: string; text: string; rows: CookieRow[] };
    manageTitle: string;
    manage: string;
    browser: string;
    googleTitle: string;
    google: string;
  }
> = {
  es: {
    description:
      "Qué cookies usa la web de Persianas Bayres, para qué sirven y cómo puedes aceptarlas, rechazarlas o cambiar tu elección.",
    intro: [
      "Las cookies son pequeños archivos que una web guarda en tu navegador. Algunas son necesarias para que la web funcione; otras sirven para medir visitas o anuncios y solo se usan si tú las aceptas.",
      "En esta web no se carga ningún servicio de Google hasta que pulsas «Aceptar» en el aviso de cookies. Si pulsas «Rechazar», solo se usan las técnicas que ves abajo.",
    ],
    tableTitle: "Cookies que usamos",
    columns: ["Nombre", "Titular", "Para qué sirve", "Duración"],
    technical: {
      title: "Técnicas (no necesitan tu consentimiento)",
      text: "Son imprescindibles para recordar tus elecciones y están exentas de consentimiento (art. 22.2 de la LSSI).",
      rows: [
        {
          name: "NEXT_LOCALE",
          provider: LEGAL.dominio,
          purpose: "Recordar el idioma que eliges (español o inglés).",
          duration: "1 año",
        },
        {
          name: "bayres-consent (almacenamiento local)",
          provider: LEGAL.dominio,
          purpose: "Recordar si aceptaste o rechazaste las cookies.",
          duration: "Hasta que borres los datos del navegador",
        },
      ],
    },
    analytics: {
      title: "Analítica y medición de anuncios (solo si las aceptas)",
      text: "Nos ayudan a saber cuántas personas visitan la web, qué páginas consultan, cuántas piden cita y qué anuncios funcionan. No enviamos a Google tu nombre, teléfono, email ni dirección.",
      rows: [
        {
          name: "_ga",
          provider: "Google (Google Analytics)",
          purpose: "Distinguir visitantes de forma anónima para contar visitas.",
          duration: "2 años",
        },
        {
          name: "_ga_<ID>",
          provider: "Google (Google Analytics)",
          purpose: "Mantener el estado de la sesión de analítica.",
          duration: "2 años",
        },
        {
          name: "_gcl_au",
          provider: "Google (Google Ads)",
          purpose: "Medir si una visita o una cita llega desde un anuncio.",
          duration: "90 días",
        },
      ],
    },
    manageTitle: "Cómo aceptar, rechazar o cambiar tu elección",
    manage:
      "La primera vez que entras te mostramos un aviso con dos botones, «Aceptar» y «Rechazar». Puedes cambiar tu elección cuando quieras desde «Preferencias de cookies», al pie de cada página o aquí mismo. Si retiras tu consentimiento, borramos las cookies de Google Analytics de este sitio.",
    browser:
      "También puedes bloquear o borrar las cookies desde la configuración de tu navegador.",
    googleTitle: "Google",
    google:
      "Google puede tratar estos datos fuera del Espacio Económico Europeo. Puedes consultar cómo lo hace en su política de privacidad: policies.google.com/privacy y policies.google.com/technologies/partner-sites.",
  },
  en: {
    description:
      "Which cookies the Persianas Bayres website uses, what they're for and how you can accept, reject or change your choice.",
    intro: [
      "Cookies are small files a website stores in your browser. Some are needed for the site to work; others measure visits or ads and are only used if you accept them.",
      "No Google service is loaded on this site until you click “Accept” on the cookie notice. If you click “Reject”, only the technical ones listed below are used.",
    ],
    tableTitle: "Cookies we use",
    columns: ["Name", "Owner", "Purpose", "Duration"],
    technical: {
      title: "Technical (no consent needed)",
      text: "They are essential to remember your choices and are exempt from consent (art. 22.2 of Spain's LSSI).",
      rows: [
        {
          name: "NEXT_LOCALE",
          provider: LEGAL.dominio,
          purpose: "Remember the language you choose (Spanish or English).",
          duration: "1 year",
        },
        {
          name: "bayres-consent (local storage)",
          provider: LEGAL.dominio,
          purpose: "Remember whether you accepted or rejected cookies.",
          duration: "Until you clear your browser data",
        },
      ],
    },
    analytics: {
      title: "Analytics and ad measurement (only if you accept)",
      text: "They help us know how many people visit the site, which pages they read, how many book a visit and which ads work. We never send Google your name, phone, email or address.",
      rows: [
        {
          name: "_ga",
          provider: "Google (Google Analytics)",
          purpose: "Tell visitors apart anonymously to count visits.",
          duration: "2 years",
        },
        {
          name: "_ga_<ID>",
          provider: "Google (Google Analytics)",
          purpose: "Keep the analytics session state.",
          duration: "2 years",
        },
        {
          name: "_gcl_au",
          provider: "Google (Google Ads)",
          purpose: "Measure whether a visit or a booking came from an ad.",
          duration: "90 days",
        },
      ],
    },
    manageTitle: "How to accept, reject or change your choice",
    manage:
      "On your first visit we show a notice with two buttons, “Accept” and “Reject”. You can change your choice anytime from “Cookie preferences” at the bottom of every page or right here. If you withdraw consent, we delete this site's Google Analytics cookies.",
    browser: "You can also block or delete cookies in your browser settings.",
    googleTitle: "Google",
    google:
      "Google may process this data outside the European Economic Area. You can read how in its privacy policy: policies.google.com/privacy and policies.google.com/technologies/partner-sites.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  return legalMetadata("cookies", locale, COPY[locale].description);
}

function CookieTable({
  rows,
  columns,
}: {
  rows: CookieRow[];
  columns: [string, string, string, string];
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="bg-white/[0.04] text-white">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {rows.map((row) => (
            <tr key={row.name}>
              <td className="px-4 py-3 font-mono text-xs text-white">{row.name}</td>
              <td className="px-4 py-3">{row.provider}</td>
              <td className="px-4 py-3">{row.purpose}</td>
              <td className="whitespace-nowrap px-4 py-3">{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const current = COPY[locale];
  const analyticsEnabled = Boolean(getGaId());

  return (
    <LegalPage slug="cookies" locale={locale}>
      {current.intro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <h2>{current.tableTitle}</h2>

      <h3>{current.technical.title}</h3>
      <p>{current.technical.text}</p>
      <CookieTable rows={current.technical.rows} columns={current.columns} />

      <h3>{current.analytics.title}</h3>
      <p>{current.analytics.text}</p>
      <CookieTable rows={current.analytics.rows} columns={current.columns} />

      <h2>{current.manageTitle}</h2>
      <p>{current.manage}</p>
      {analyticsEnabled && (
        <p className="text-white">
          <CookiePreferencesLink locale={locale} />
        </p>
      )}
      <p>{current.browser}</p>

      <h2>{current.googleTitle}</h2>
      <p>{current.google}</p>

      {locale === "es" ? (
        <>
          <h2>Responsable y contacto</h2>
          <p>
            El responsable de esta web es {LEGAL.titular}. Si tienes cualquier duda sobre las
            cookies, escríbenos a <LegalEmail />. Cómo tratamos tus datos personales lo explicamos
            en la <LegalLink slug="privacidad" locale={locale} />, y el resto de datos del titular
            están en el <LegalLink slug="aviso-legal" locale={locale} />.
          </p>
        </>
      ) : (
        <>
          <h2>Owner and contact</h2>
          <p>
            This site is run by {LEGAL.titular}. If you have any questions about cookies, email us
            at <LegalEmail />. How we handle your personal data is explained in our{" "}
            <LegalLink slug="privacidad" locale={locale} />, and the rest of the owner&apos;s
            details are in our <LegalLink slug="aviso-legal" locale={locale} />.
          </p>
        </>
      )}
    </LegalPage>
  );
}
