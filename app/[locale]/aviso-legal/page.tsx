import type { Metadata } from "next";
import LegalPage, { LegalEmail, LegalLink, legalMetadata } from "@/components/legal/LegalPage";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import { LEGAL, isApplicable } from "@/lib/legal";
import type { Locale } from "@/lib/types";

// Legal notice required by art. 10 LSSI-CE. Owner data: lib/legal.ts.

const DESCRIPTION: Record<Locale, string> = {
  es: "Datos del titular de persianasbayres.com y condiciones de uso del sitio.",
  en: "Owner details for persianasbayres.com and the site's terms of use.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  return legalMetadata("aviso-legal", locale, DESCRIPTION[locale]);
}

function OwnerList({ locale }: { locale: Locale }) {
  const labels =
    locale === "es"
      ? ["Titular", "NIF", "Domicilio", "Email", "Teléfono", "Sitio web", "Datos registrales"]
      : ["Owner", "Tax ID (NIF)", "Address", "Email", "Phone", "Website", "Company registration"];
  return (
    <ul>
      <li>
        {labels[0]}: {LEGAL.titular}
      </li>
      <li>
        {labels[1]}: {LEGAL.nif}
      </li>
      {/* LSSI-CE art. 10.1.b; omitted when lib/legal.ts says "No aplica". */}
      {isApplicable(LEGAL.registroMercantil) && (
        <li>
          {labels[6]}: {LEGAL.registroMercantil}
        </li>
      )}
      <li>
        {labels[2]}: {LEGAL.domicilio}
      </li>
      <li>
        {labels[3]}: <LegalEmail />
      </li>
      <li>
        {labels[4]}: {LEGAL.telefono}
      </li>
      <li>
        {labels[5]}: {LEGAL.dominio}
      </li>
    </ul>
  );
}

export default async function AvisoLegalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  if (locale === "en") {
    return (
      <LegalPage slug="aviso-legal" locale={locale}>
        <h2>Who we are</h2>
        <p>
          This website, {LEGAL.dominio}, belongs to the person or company below, in line with
          Spain&apos;s Information Society Services Act (LSSI-CE, art. 10):
        </p>
        <OwnerList locale={locale} />

        <h2>What we do</h2>
        <p>
          We repair and install blinds and fly screens, including blind motorisation, in Alicante
          and nearby towns. The site tells you about our services and lets you ask for a visit or
          message us on WhatsApp.
        </p>

        <h2>Using this site</h2>
        <p>
          You can browse the site freely and at no cost. By using it you agree to do so lawfully
          and in good faith: don&apos;t try to damage it, get into areas you aren&apos;t meant to
          access, or send false information through the appointment form.
        </p>
        <p>
          Asking for an appointment doesn&apos;t commit you to anything. Prices are agreed once
          we&apos;ve seen the job, before any work starts.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The texts, photos, videos, logo and design of this site belong to {LEGAL.titular} or are
          used with the owner&apos;s permission. You may view them and share links to the site,
          but you may not copy, change or reuse them, especially for commercial purposes, without
          our written permission.
        </p>

        <h2>Liability</h2>
        <p>
          We keep the information on this site accurate and up to date, but it is for guidance:
          what we can do and what it will cost always depends on seeing each blind or window. We
          aren&apos;t liable for temporary outages or technical faults beyond our control.
        </p>
        <p>
          Some links take you to other sites (Google Maps, WhatsApp). We don&apos;t control them,
          so we aren&apos;t responsible for their content or how they handle your data.
        </p>

        <h2>Your data and cookies</h2>
        <p>
          How we handle your personal data is explained in our{" "}
          <LegalLink slug="privacidad" locale={locale} />, and which cookies we use in our{" "}
          <LegalLink slug="cookies" locale={locale} />.
        </p>

        <h2>Applicable law</h2>
        <p>
          This notice is governed by Spanish law. If a dispute arises and you are a consumer, it
          will be heard by the courts of your place of residence, as consumer law provides.
        </p>
      </LegalPage>
    );
  }

  return (
    <LegalPage slug="aviso-legal" locale={locale}>
      <h2>Quiénes somos</h2>
      <p>
        Esta web, {LEGAL.dominio}, pertenece a la persona o empresa que figura abajo, tal como
        exige la Ley de Servicios de la Sociedad de la Información (LSSI-CE, art. 10):
      </p>
      <OwnerList locale={locale} />

      <h2>A qué nos dedicamos</h2>
      <p>
        Reparamos e instalamos persianas y mosquiteras, incluida la motorización de persianas, en
        Alicante y alrededores. La web sirve para contarte qué hacemos y para que puedas pedirnos
        una visita o escribirnos por WhatsApp.
      </p>

      <h2>Uso de la web</h2>
      <p>
        Puedes navegar por la web libremente y sin coste. Al usarla te comprometes a hacerlo de
        forma lícita y de buena fe: no intentes dañarla, acceder a zonas que no son públicas ni
        enviar datos falsos a través del formulario de cita.
      </p>
      <p>
        Pedir una cita no te obliga a nada. El precio se acuerda después de ver el trabajo y antes
        de empezar.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, fotos, vídeos, logotipo y diseño de esta web son de {LEGAL.titular} o se usan
        con permiso de su autor. Puedes verlos y compartir enlaces a la web, pero no copiarlos,
        modificarlos ni reutilizarlos, sobre todo con fines comerciales, sin nuestro permiso por
        escrito.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        Cuidamos que la información de la web sea correcta y esté al día, pero es orientativa: qué
        se puede hacer y cuánto cuesta depende siempre de ver cada persiana o ventana. No
        respondemos de interrupciones temporales ni de fallos técnicos ajenos a nosotros.
      </p>
      <p>
        Algunos enlaces te llevan a otras webs (Google Maps, WhatsApp). No las controlamos, así que
        no somos responsables de su contenido ni de cómo tratan tus datos.
      </p>

      <h2>Tus datos y las cookies</h2>
      <p>
        Cómo tratamos tus datos personales lo explicamos en la{" "}
        <LegalLink slug="privacidad" locale={locale} />, y qué cookies usamos, en la{" "}
        <LegalLink slug="cookies" locale={locale} />.
      </p>

      <h2>Ley aplicable</h2>
      <p>
        Este aviso se rige por la ley española. Si surge un conflicto y eres consumidor, lo
        resolverán los juzgados de tu domicilio, como prevé la normativa de consumo.
      </p>
    </LegalPage>
  );
}
