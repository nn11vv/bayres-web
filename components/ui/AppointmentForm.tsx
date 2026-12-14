"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import type { Locale, ServiceContent } from "@/lib/types";
import { isServiceAvailable } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { getGaClientId, hasAnalyticsConsent } from "@/lib/analytics";
import { LEGAL } from "@/lib/legal";

// First-layer GDPR notice shown under the submit button (art. 13 RGPD /
// art. 11 LOPDGDD). Full details live on /{locale}/privacidad.
const PRIVACY_NOTICE: Record<Locale, { before: string; link: string }> = {
  es: {
    before: `Responsable: ${LEGAL.titular}. Finalidad: gestionar tu solicitud de cita. Base jurídica: tu solicitud. Más información en la`,
    link: "Política de privacidad",
  },
  en: {
    before: `Controller: ${LEGAL.titular}. Purpose: handling your appointment request. Legal basis: your request. More information in our`,
    link: "Privacy policy",
  },
};

type FormStatus = "idle" | "loading" | "success" | "error";

const LABELS: Record<Locale, Record<string, string>> = {
  es: {
    name: "Nombre",
    phone: "Teléfono",
    service: "Servicio",
    servicePlaceholder: "Elige un servicio",
    time: "Hora preferida",
    timePlaceholder: "Elige una franja",
    description: "Cuéntanos más (opcional)",
    submit: "Enviar solicitud",
    submitting: "Enviando…",
    successTitle: "¡Solicitud enviada!",
    successText: "Te respondemos a la brevedad.",
    error: "No se pudo enviar. Prueba de nuevo o escríbenos por WhatsApp.",
  },
  en: {
    name: "Name",
    phone: "Phone",
    service: "Service",
    servicePlaceholder: "Choose a service",
    time: "Preferred time",
    timePlaceholder: "Choose a time slot",
    description: "Tell us more (optional)",
    submit: "Send request",
    submitting: "Sending…",
    successTitle: "Request sent!",
    successText: "We'll get back to you shortly.",
    error: "Couldn't send it. Try again or message us on WhatsApp.",
  },
};

const TIME_SLOTS: Record<Locale, { value: string; label: string }[]> = {
  es: [
    { value: "manana", label: "Mañana (9 a 13h)" },
    { value: "tarde", label: "Tarde (15 a 18h)" },
    { value: "cualquiera", label: "Me van bien ambas" },
  ],
  en: [
    { value: "manana", label: "Morning (9am–1pm)" },
    { value: "tarde", label: "Afternoon (3–6pm)" },
    { value: "cualquiera", label: "Either works for me" },
  ],
};

const fieldClass =
  "w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-primary-bright focus:outline-none";

const labelClass = "mb-1.5 block text-[11px] uppercase tracking-wide text-white/50";

export default function AppointmentForm({
  locale,
  services,
}: {
  locale: Locale;
  services: ServiceContent[];
}) {
  const labels = LABELS[locale];
  // The form renders twice on the home (hero + contact): per-instance ids
  // keep them unique and each <label htmlFor> on its own field. `name`
  // attributes (what /api/citas reads) are unchanged.
  const uid = useId();
  const fieldId = (field: string) => `${uid}-${field}`;
  const [status, setStatus] = useState<FormStatus>("idle");
  const confirmationRef = useRef<HTMLDivElement>(null);
  const bookableServices = services.filter((service) => isServiceAvailable(service.slug));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    setStatus("loading");

    const form = new FormData(formEl);
    const payload = {
      locale,
      name: form.get("name"),
      phone: form.get("phone"),
      service: form.get("service"),
      time: form.get("time"),
      description: form.get("description"),
      // The server sends cita_completada to GA only when consent is
      // "granted"; ga_client_id ties it to this visitor's GA session.
      consent: hasAnalyticsConsent() ? "granted" : "denied",
      ga_client_id: getGaClientId(),
    };

    try {
      const response = await fetch("/api/citas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("request_failed");
      }

      setStatus("success");
      formEl.reset();
    } catch {
      setStatus("error");
    }
  }

  const isSuccess = status === "success";

  // The form goes inert on success, which drops focus from the submit
  // button: hand it to the confirmation so keyboard users aren't sent
  // back to the top of the page.
  useEffect(() => {
    if (isSuccess) confirmationRef.current?.focus({ preventScroll: true });
  }, [isSuccess]);

  // Form and confirmation share one grid cell (styles in globals.css,
  // "Appointment form blind roll"), so the card keeps the form's height
  // and nothing jumps when the form rolls up.
  return (
    <div className="appointment-stack">
      <form
        onSubmit={handleSubmit}
        inert={isSuccess}
        className={cn(
          "appointment-form grid grid-cols-1 gap-4 sm:grid-cols-2",
          isSuccess && "is-rolled",
        )}
      >
        <div className="sm:col-span-1">
          <label htmlFor={fieldId("name")} className={labelClass}>
            {labels.name}
          </label>
          <input id={fieldId("name")} name="name" type="text" required className={fieldClass} />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor={fieldId("phone")} className={labelClass}>
            {labels.phone}
          </label>
          <input id={fieldId("phone")} name="phone" type="tel" required className={fieldClass} />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor={fieldId("service")} className={labelClass}>
            {labels.service}
          </label>
          <select id={fieldId("service")} name="service" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              {labels.servicePlaceholder}
            </option>
            {bookableServices.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1">
          <label htmlFor={fieldId("time")} className={labelClass}>
            {labels.time}
          </label>
          <select id={fieldId("time")} name="time" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              {labels.timePlaceholder}
            </option>
            {TIME_SLOTS[locale].map((slot) => (
              <option key={slot.value} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fieldId("description")} className={labelClass}>
            {labels.description}
          </label>
          <textarea id={fieldId("description")} name="description" rows={3} className={fieldClass} />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={status === "loading"}
            className={cn(
              "w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:scale-[1.02] hover:bg-primary-bright hover:brightness-110 disabled:opacity-60 disabled:hover:scale-100",
            )}
          >
            {status === "loading" ? labels.submitting : labels.submit}
          </button>
          {status === "error" && (
            <p className="mt-2 text-sm text-red-400">{labels.error}</p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-white/50">
            {PRIVACY_NOTICE[locale].before}{" "}
            <Link
              href={`/${locale}/privacidad`}
              className="underline underline-offset-2 transition-colors hover:text-white"
            >
              {PRIVACY_NOTICE[locale].link}
            </Link>
            .
          </p>
        </div>
      </form>

      {/* Live region stays mounted so screen readers pick up the content
          when it is inserted on success. */}
      <div aria-live="polite" className="appointment-confirmation-slot">
        {isSuccess && (
          <div
            ref={confirmationRef}
            tabIndex={-1}
            className="appointment-confirmation flex flex-col items-center justify-center text-center focus:outline-none"
          >
            <svg
              className="appointment-check h-16 w-16 text-primary-bright"
              viewBox="0 0 52 52"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="26" cy="26" r="24" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
              <path
                className="appointment-check-path"
                d="M15 27l7.5 7.5L37 19"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
              />
            </svg>
            <p className="mt-5 font-heading text-xl text-white">{labels.successTitle}</p>
            <p className="mt-2 text-sm text-white/70">{labels.successText}</p>
          </div>
        )}
      </div>
    </div>
  );
}
