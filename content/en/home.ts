import type { HomeContent } from "@/lib/types";

export const home: HomeContent = {
  hero: {
    badge: "+200 five-star reviews on Google",
    headline: "Blind repair in Alicante",
    headlineAccent: "Persianas Bayres",
    subheadline:
      "Over 30 years of experience repairing, installing and motorising blinds. Reliable, trustworthy work. We take care of your home.",
    ctaWhatsApp: "Chat on WhatsApp",
    ctaForm: "Request a quote",
    trustPills: [
      "Homes and residents' associations",
      "Free quote, no obligation",
      "English-speaking team",
      "Alicante & surrounding areas",
    ],
  },
  stats: [
    { value: 200, suffix: "+", label: "Google reviews" },
    { value: 5, decimals: 1, suffix: "", label: "Average rating" },
    { value: 30, suffix: "+", label: "Years of craft" },
    { value: 3, suffix: "", label: "Generations" },
  ],
  services: {
    label: "What we do",
    title: "Our services",
    subtitle:
      "Blinds and fly screens: we repair, install and motorise, with three generations of craft.",
    secondaryLabel: "We also do",
  },
  whyUs: {
    label: "Why choose us",
    title: "What +200 customers say",
    subtitle: "Not marketing. Just the words of people who already chose us.",
    pillars: [
      {
        icon: "calendar",
        title: "We confirm when we can come",
        description:
          "Tell us what's happening and where the property is. We arrange the visit around the address and our schedule.",
      },
      {
        icon: "users",
        title: "Three generations of trade",
        description:
          "Julián, Juan and Brisa. A family business where every job carries the family name. A job well done isn't a slogan here, it's tradition.",
      },
      {
        icon: "wallet",
        title: "Clear quotes, no surprises",
        description:
          "Before we start, we explain what needs doing and what it costs. No hidden charges. No extras at the end.",
      },
      {
        icon: "languages",
        title: "English spoken",
        description:
          "We know many residents in and around Alicante don't speak Spanish. We speak English too, same number: +34 695 266 981.",
      },
      {
        icon: "wrench",
        title: "We check first, then advise",
        description:
          "We won't recommend replacing what can be repaired. We look at the problem, explain your options, and you decide.",
      },
      {
        icon: "pin",
        title: "Alicante & surrounding areas",
        description:
          "Alicante, San Vicente del Raspeig, San Juan de Alicante, Playa de San Juan, El Campello, Mutxamel, Busot and Villajoyosa. Your neighbourhood, our patch.",
      },
    ],
  },
  reviews: {
    label: "Real reviews",
    title: "More than 200 reviews. 5-star rating.",
    subtitle:
      "Our customers' trust is our best endorsement. Discover their experiences and opinions on Google.",
    ctaViewAll: "See all reviews on Google",
  },
  zones: {
    label: "Where we work",
    title: "Service areas in and around Alicante",
    subtitle: "Areas we cover regularly. Outside these, ask us — no obligation.",
    regular: { badge: "Regular service area", title: "Alicante and metropolitan area" },
    onRequest: { badge: "On request", title: "Other towns" },
    neighbourhoodsNote:
      "We cover every neighbourhood, including Villafranqueza, La Albufereta and Cabo de las Huertas (Alicante), Bonalba (Mutxamel) and Coveta Fumà and Fabraquer (El Campello).",
  },
  contact: {
    label: "Contact",
    title: "Let's talk",
    subtitle: "Fastest way: WhatsApp. We reply within minutes.",
    formTitle: "Tell us what you need",
    formSubtitle: "We'll contact you on WhatsApp to confirm the visit.",
  },
};
