import type { HomeContent } from "@/lib/types";

export const home: HomeContent = {
  hero: {
    badge: "+200 reseñas · 5 estrellas en Google",
    headline: "Reparación de persianas en Alicante",
    headlineAccent: "Persianas Bayres",
    subheadline:
      "Más de 30 años de experiencia en reparación, instalación y motorización de persianas. Trabajo confiable y seguro. Cuidamos tu hogar.",
    ctaWhatsApp: "Consulta por WhatsApp",
    ctaForm: "Pedir presupuesto",
    trustPills: [
      "Priorizamos urgencias",
      "Presupuesto sin compromiso",
      "English spoken",
      "Alicante y alrededores",
    ],
  },
  stats: [
    { value: 200, suffix: "+", label: "Reseñas en Google" },
    { value: 5, decimals: 1, suffix: "", label: "Valoración media" },
    { value: 30, suffix: "+", label: "Años de oficio" },
    { value: 3, suffix: "", label: "Generaciones" },
  ],
  services: {
    label: "Lo que hacemos",
    title: "Servicios que ofrecemos",
    subtitle:
      "Persianas y mosquiteras: reparamos, instalamos y motorizamos, con el oficio de tres generaciones.",
    secondaryLabel: "También hacemos",
  },
  whyUs: {
    label: "Por qué elegirnos",
    title: "Lo que dicen +200 clientes",
    subtitle: "No es marketing. Son las palabras de quienes ya nos eligieron.",
    pillars: [
      {
        icon: "zap",
        title: "Respuesta rápida cuando urge",
        description:
          "Cuando algo no puede esperar, lo sabemos. Priorizamos las urgencias y hacemos lo posible por llegar en el día o al siguiente.",
      },
      {
        icon: "users",
        title: "3 generaciones de oficio",
        description:
          "Julián, Juan y Brisa. Empresa familiar donde cada trabajo lleva el apellido detrás. El trabajo bien hecho no es un eslogan, es una tradición.",
      },
      {
        icon: "wallet",
        title: "Presupuesto claro, sin sorpresas",
        description:
          "Antes de empezar, te explicamos qué hay que hacer y cuánto cuesta. Sin cobros ocultos. Sin extras al final.",
      },
      {
        icon: "languages",
        title: "Hablamos inglés",
        description:
          "Sabemos que muchos vecinos de Alicante y alrededores no hablan español. Atendemos en inglés, mismo número: +34 695 266 981.",
      },
      {
        icon: "wrench",
        title: "Primero revisamos, después recomendamos",
        description:
          "No recomendamos cambiar lo que se puede reparar. Vemos el problema, te explicamos las opciones, y tú decides.",
      },
      {
        icon: "pin",
        title: "Alicante y alrededores",
        description:
          "Alicante, San Vicente del Raspeig, San Juan de Alicante, Playa de San Juan, El Campello, Mutxamel, Busot y Villajoyosa. Tu barrio, nuestra zona.",
      },
    ],
  },
  reviews: {
    label: "Reseñas reales",
    title: "Más de 200 reseñas. Valoración de 5 estrellas.",
    subtitle:
      "La confianza de nuestros clientes es nuestro mejor aval. Descubre sus experiencias y opiniones en Google.",
    ctaViewAll: "Ver todas las reseñas en Google",
  },
  zones: {
    label: "Dónde trabajamos",
    title: "Zonas de servicio en Alicante y alrededores",
    subtitle: "Zonas donde vamos habitualmente. Fuera de estas, consulta sin compromiso.",
    regular: { badge: "Zona de servicio habitual", title: "Alicante y área metropolitana" },
    onRequest: { badge: "Bajo consulta", title: "Otras localidades" },
    neighbourhoodsNote:
      "Atendemos todos los barrios, incluidos Villafranqueza, La Albufereta y Cabo de las Huertas (Alicante), Bonalba (Mutxamel) y Coveta Fumà y Fabraquer (El Campello).",
  },
  contact: {
    label: "Contacto",
    title: "Hablemos",
    subtitle: "Lo más rápido: WhatsApp. Te respondemos en minutos.",
    formTitle: "Cuéntanos qué necesitas",
    formSubtitle: "Te contactamos por WhatsApp para confirmar la visita.",
  },
};
