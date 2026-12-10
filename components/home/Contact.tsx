import AppointmentForm from "@/components/ui/AppointmentForm";
import RevealSection from "@/components/ui/RevealSection";
import { SITE, TELEFONO_ES, WHATSAPP_ES } from "@/lib/constants";
import { getContent } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { HomeContent, Locale, ServiceContent } from "@/lib/types";

// Single number for calls and WhatsApp now — one card per channel, no
// ES/EN split (there's no separate English line anymore).
const CONTACT_OPTIONS = (locale: Locale) => [
  {
    label: "WhatsApp",
    value: TELEFONO_ES,
    href: WHATSAPP_ES,
    whatsapp: true,
  },
  {
    label: locale === "es" ? "Teléfono" : "Phone",
    value: TELEFONO_ES,
    href: `tel:${TELEFONO_ES.replace(/\s/g, "")}`,
  },
  {
    label: locale === "es" ? "Cómo llegar" : "Directions",
    value: locale === "es" ? "Ver en Google Maps" : "View on Google Maps",
    href: SITE.social.google,
  },
];

export default async function Contact({ locale }: { locale: Locale }) {
  const [home, services] = await Promise.all([
    getContent<HomeContent>(locale, "home"),
    getContent<ServiceContent[]>(locale, "services"),
  ]);
  const { contact } = home;

  return (
    <section id="contacto" className="px-4 py-24 sm:px-6 sm:py-28">
      <RevealSection className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-sm font-medium uppercase tracking-wide text-primary-bright">
            {contact.label}
          </span>
          <h2 className="mt-2 font-heading text-3xl text-white sm:text-4xl">
            {contact.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">{contact.subtitle}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CONTACT_OPTIONS(locale).map((option) => (
            <a
              key={option.label}
              href={option.href}
              target={option.href.startsWith("http") ? "_blank" : undefined}
              rel={option.href.startsWith("http") ? "noopener noreferrer" : undefined}
              // WhatsApp card sits with the appointment form; always the ES number.
              data-wa-ubicacion={option.whatsapp ? "form" : undefined}
              data-wa-numero={option.whatsapp ? "es" : undefined}
              className={cn(
                "rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/5",
                option.whatsapp ? "hover:border-whatsapp/50" : "hover:border-primary/30",
              )}
            >
              <p className="text-sm text-white/50">{option.label}</p>
              <p className="mt-1 font-medium text-white">{option.value}</p>
            </a>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8">
          <h3 className="font-heading text-xl text-white">{contact.formTitle}</h3>
          <p className="mt-1 text-sm text-white/70">{contact.formSubtitle}</p>
          <div className="mt-6">
            <AppointmentForm locale={locale} services={services} />
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
