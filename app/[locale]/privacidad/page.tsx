import type { Metadata } from "next";
import LegalPage, { LegalEmail, LegalLink, legalMetadata } from "@/components/legal/LegalPage";
import { isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import { LEGAL } from "@/lib/legal";
import type { Locale } from "@/lib/types";

// Privacy policy (GDPR arts. 13-14, LOPDGDD). Owner data: lib/legal.ts.
// Keep the processors list in sync with what the site really uses
// (Supabase: app/api/citas, Resend: notification email, Vercel: hosting,
// Google: analytics only after cookie consent).

const DESCRIPTION: Record<Locale, string> = {
  es: "Qué datos personales tratamos cuando pides una cita, para qué, durante cuánto tiempo y cómo ejercer tus derechos.",
  en: "What personal data we handle when you book a visit, why, for how long and how to exercise your rights.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  return legalMetadata("privacidad", locale, DESCRIPTION[locale]);
}

export default async function PrivacidadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  if (locale === "en") {
    return (
      <LegalPage slug="privacidad" locale={locale}>
        <p>
          This policy explains, in plain terms, what we do with your personal data when you use{" "}
          {LEGAL.dominio} or ask us for a visit, in line with the EU General Data Protection
          Regulation (GDPR) and Spain&apos;s data protection act (LOPDGDD).
        </p>

        <h2>Who is responsible for your data</h2>
        <ul>
          <li>Controller: {LEGAL.titular}</li>
          <li>Tax ID (NIF): {LEGAL.nif}</li>
          <li>Address: {LEGAL.domicilio}</li>
          <li>
            Email: <LegalEmail />
          </li>
          <li>Phone: {LEGAL.telefono}</li>
        </ul>

        <h2>What data we handle</h2>
        <p>When you ask for an appointment, through the form or by message, we handle:</p>
        <ul>
          <li>Your name and phone number.</li>
          <li>The address of the visit, when you give it to us so we can come to your home.</li>
          <li>The service you need and your preferred time slot.</li>
          <li>Whatever you tell us in your message, if you write one.</li>
        </ul>
        <p>
          Name and phone number are required: without them we can&apos;t get back to you. Please
          don&apos;t include sensitive information (health, for example) in your message.
        </p>
        <p>
          If you accept analytics cookies, Google Analytics also collects browsing data (pages
          visited, device, approximate location). We never send it your name, phone, email or
          address. Details are in our <LegalLink slug="cookies" locale={locale} />.
        </p>

        <h2>What we use it for</h2>
        <ul>
          <li>
            To handle your appointment request and contact you on WhatsApp or by phone to arrange
            the visit, give you a quote and do the job.
          </li>
          <li>
            Only if you accept analytics cookies: to measure how the site and our ads are used, so
            we can improve them.
          </li>
        </ul>

        <h2>Legal basis</h2>
        <ul>
          <li>
            Your appointment request: taking steps you ask for before a possible contract (art.
            6.1.b GDPR).
          </li>
          <li>Analytics and ad measurement: your consent (art. 6.1.a GDPR), which you can withdraw at any time.</li>
        </ul>

        <h2>How long we keep it</h2>
        {/* TODO(revisar): the owner must confirm these retention periods. */}
        <p>
          We keep your request for as long as needed to handle the appointment and for up to 12
          months afterwards, in case you contact us again about the same job. If you hire us, we
          keep the data linked to the job and the invoice for the periods required by tax and
          commercial law. After that, we delete it.
        </p>

        <h2>Who else can see it</h2>
        <p>
          We don&apos;t sell your data or pass it on to third parties for their own purposes. To
          run the site we rely on service providers that process data only on our behalf and
          following our instructions:
        </p>
        <ul>
          <li>Supabase: the database where appointment requests are stored.</li>
          <li>Resend: sends us an email alert when a new request comes in.</li>
          <li>Vercel: hosts the website.</li>
          <li>Google: analytics and ad measurement, only if you accept cookies.</li>
        </ul>
        <p>
          If we talk on WhatsApp, that conversation is also handled by WhatsApp under its own
          terms and privacy policy.
        </p>
        <p>We will only share your data with public authorities when the law requires it.</p>

        <h2>Transfers outside the EEA</h2>
        <p>
          Some of these providers may process data outside the European Economic Area, for example
          in the United States. When that happens, the transfer relies on the safeguards provided
          for in the GDPR, such as the European Commission&apos;s standard contractual clauses or,
          where the provider has joined it, the EU-US Data Privacy Framework.
        </p>

        <h2>Your rights</h2>
        <p>You can ask us at any time to:</p>
        <ul>
          <li>Access the data we hold about you.</li>
          <li>Correct it if it&apos;s wrong.</li>
          <li>Delete it.</li>
          <li>Object to us using it.</li>
          <li>Restrict how we use it.</li>
          <li>Give it to you, or to someone else, in a commonly used format (portability).</li>
        </ul>
        <p>
          Just email <LegalEmail /> saying which right you want to exercise. We may ask you to
          prove your identity, and we&apos;ll reply within one month.
        </p>
        <p>
          If you think we haven&apos;t handled your data properly, you can complain to the Spanish
          Data Protection Agency (AEPD) at{" "}
          <a
            href="https://www.aepd.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline underline-offset-2"
          >
            www.aepd.es
          </a>
          .
        </p>

        <h2>Automated decisions</h2>
        <p>We don&apos;t use your data to make automated decisions that significantly affect you.</p>

        <p>
          Other information about the site owner is in our{" "}
          <LegalLink slug="aviso-legal" locale={locale} />.
        </p>
      </LegalPage>
    );
  }

  return (
    <LegalPage slug="privacidad" locale={locale}>
      <p>
        En esta política te contamos, sin rodeos, qué hacemos con tus datos personales cuando usas{" "}
        {LEGAL.dominio} o nos pides una visita, de acuerdo con el Reglamento General de Protección
        de Datos (RGPD) y la Ley Orgánica de Protección de Datos (LOPDGDD).
      </p>

      <h2>Quién es el responsable de tus datos</h2>
      <ul>
        <li>Responsable: {LEGAL.titular}</li>
        <li>NIF: {LEGAL.nif}</li>
        <li>Domicilio: {LEGAL.domicilio}</li>
        <li>
          Email: <LegalEmail />
        </li>
        <li>Teléfono: {LEGAL.telefono}</li>
      </ul>

      <h2>Qué datos tratamos</h2>
      <p>Cuando nos pides una cita, por el formulario o por mensaje, tratamos:</p>
      <ul>
        <li>Tu nombre y tu teléfono.</li>
        <li>La dirección de la visita, cuando nos la das para ir a tu domicilio.</li>
        <li>El servicio que necesitas y la franja horaria que prefieres.</li>
        <li>Lo que nos cuentes en tu mensaje, si nos escribes uno.</li>
      </ul>
      <p>
        El nombre y el teléfono son obligatorios: sin ellos no podemos contestarte. Te pedimos que
        no incluyas en el mensaje información sensible (por ejemplo, de salud).
      </p>
      <p>
        Si aceptas las cookies de analítica, Google Analytics recoge además datos de navegación
        (páginas que visitas, dispositivo, ubicación aproximada). Nunca le enviamos tu nombre,
        teléfono, email ni dirección. Tienes el detalle en la{" "}
        <LegalLink slug="cookies" locale={locale} />.
      </p>

      <h2>Para qué los usamos</h2>
      <ul>
        <li>
          Para gestionar tu solicitud de cita y contactarte por WhatsApp o por teléfono para
          concretar la visita, darte presupuesto y hacer el trabajo.
        </li>
        <li>
          Solo si aceptas las cookies de analítica: para medir cómo se usan la web y nuestros
          anuncios, y así mejorarlos.
        </li>
      </ul>

      <h2>Base jurídica</h2>
      <ul>
        <li>
          Tu solicitud de cita: aplicar medidas precontractuales que tú nos pides (art. 6.1.b del
          RGPD).
        </li>
        <li>
          Analítica y medición de anuncios: tu consentimiento (art. 6.1.a del RGPD), que puedes
          retirar cuando quieras.
        </li>
      </ul>

      <h2>Cuánto tiempo los guardamos</h2>
      {/* TODO(revisar): el titular debe confirmar estos plazos de conservación. */}
      <p>
        Guardamos tu solicitud el tiempo necesario para gestionar la cita y hasta 12 meses después,
        por si vuelves a contactarnos por el mismo trabajo. Si nos contratas, conservamos los datos
        ligados al trabajo y a la factura durante los plazos que exige la normativa fiscal y
        mercantil. Pasado ese tiempo, los borramos.
      </p>

      <h2>Quién más puede verlos</h2>
      <p>
        No vendemos tus datos ni se los cedemos a nadie para sus propios fines. Para que la web
        funcione usamos proveedores que tratan los datos solo por cuenta nuestra y siguiendo
        nuestras instrucciones:
      </p>
      <ul>
        <li>Supabase: la base de datos donde se guardan las solicitudes de cita.</li>
        <li>Resend: nos envía un aviso por email cuando llega una solicitud nueva.</li>
        <li>Vercel: aloja la web.</li>
        <li>Google: analítica y medición de anuncios, solo si aceptas las cookies.</li>
      </ul>
      <p>
        Si hablamos por WhatsApp, esa conversación la trata también WhatsApp según sus propias
        condiciones y política de privacidad.
      </p>
      <p>Solo comunicaremos tus datos a las autoridades cuando la ley nos obligue.</p>

      <h2>Transferencias fuera del EEE</h2>
      <p>
        Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, por
        ejemplo en Estados Unidos. En ese caso, la transferencia se apoya en las garantías que
        prevé el RGPD, como las cláusulas contractuales tipo de la Comisión Europea o, si el
        proveedor está adherido, el Marco de Privacidad de Datos UE-EE. UU.
      </p>

      <h2>Tus derechos</h2>
      <p>Puedes pedirnos en cualquier momento:</p>
      <ul>
        <li>Acceder a los datos que tenemos sobre ti.</li>
        <li>Rectificarlos si son incorrectos.</li>
        <li>Suprimirlos.</li>
        <li>Oponerte a que los usemos.</li>
        <li>Limitar su uso.</li>
        <li>Recibirlos, o que se los enviemos a otra persona, en un formato de uso común (portabilidad).</li>
      </ul>
      <p>
        Solo tienes que escribirnos a <LegalEmail /> indicando qué derecho quieres ejercer. Puede
        que te pidamos acreditar tu identidad, y te responderemos en el plazo de un mes.
      </p>
      <p>
        Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de
        Protección de Datos (AEPD) en{" "}
        <a
          href="https://www.aepd.es"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white underline underline-offset-2"
        >
          www.aepd.es
        </a>
        .
      </p>

      <h2>Decisiones automatizadas</h2>
      <p>No usamos tus datos para tomar decisiones automatizadas que te afecten de forma significativa.</p>

      <p>
        El resto de datos sobre el titular de la web están en el{" "}
        <LegalLink slug="aviso-legal" locale={locale} />.
      </p>
    </LegalPage>
  );
}
