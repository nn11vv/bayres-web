import type { ZoneDetailContent, ZoneSlug } from "@/lib/types";

// Same four cards on the eight regular-area pages (2026 SEO copy).
// Wooden blinds: work on the cord or strap, strap winder and axle (not the
// blind itself), never newly installed; switching to aluminium or PVC can
// be assessed. Aluminium is installed, and PVC on request.
const SERVICES: ZoneDetailContent["servicesOffered"] = [
  {
    icon: "persianas",
    title: "Blind repair",
    description:
      "We repair many types of blind. On wooden blinds we carry out work such as replacing the cord or strap, the strap winder and the axle. We don't install new wooden blinds.",
  },
  {
    icon: "persianas",
    title: "Aluminium and PVC installation",
    description:
      "We install aluminium blinds and, if you prefer, PVC ones. If you have a wooden blind and want to replace it, we can check the installation and look at switching it for an aluminium or PVC one.",
  },
  {
    icon: "mosquiteras",
    title: "Made-to-measure fly screens",
    description:
      "We fit roller, pleated and fixed fly screens, made to the size of your windows and doors.",
  },
  {
    icon: "electricidad",
    title: "Motorisation",
    description:
      "We motorise existing blinds. We check the system to see whether it can be adapted and what it needs.",
  },
];

const WOOD_ANSWER =
  "Yes. We can replace the cord or strap, the strap winder and the axle. We don't install new wooden blinds, but we can look at replacing an existing one with an aluminium or PVC blind.";

export const zonesDetail: Record<ZoneSlug, ZoneDetailContent> = {
  "san-vicente-del-raspeig": {
    name: "San Vicente del Raspeig",
    slug: "san-vicente-del-raspeig",
    seo: {
      title: "Blind Repair in San Vicente del Raspeig",
      description:
        "Blind fitter in San Vicente del Raspeig. Repairs, aluminium blinds, made-to-measure fly screens and motorisation.",
    },
    hero: {
      title: "Blind Repair in San Vicente del Raspeig",
      badge: "Regular service in San Vicente del Raspeig",
    },
    summary: "Repairs, aluminium, fly screens and motorisation for flats and detached houses.",
    intro:
      "San Vicente del Raspeig is one of our regular areas. We work in flats and detached houses, checking each blind before recommending a repair or a replacement.\n\nWe repair blinds, install aluminium blinds, fit made-to-measure fly screens and motorise existing blinds. Visits are arranged around the address and the team's availability.",
    localContext: {
      title: "What you should know about San Vicente del Raspeig",
      points: [
        "We work in flats and detached houses.",
        "Before suggesting a change, we check the condition of the blind and how it's installed.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "What work do you do in San Vicente del Raspeig?",
        answer:
          "We repair blinds, install aluminium models, fit made-to-measure fly screens and motorise existing blinds. The right solution depends on each installation.",
      },
      {
        question: "Do you repair wooden blinds?",
        answer:
          "Yes. We replace cords or straps, strap winders and axles. We don't install new wooden blinds, but we can look at swapping an existing one for an aluminium or PVC blind.",
      },
      {
        question: "Do you work in both flats and detached houses?",
        answer: "Yes. We work in both types of home in San Vicente del Raspeig.",
      },
      {
        question: "When can you come out?",
        answer:
          "It depends on the address and our availability. Tell us what work you need so we can confirm when we can come.",
      },
    ],
    cta: {
      title: "Need help with a blind in San Vicente?",
      subtitle:
        "Tell us what type of property it is and what you need repaired or installed. We'll get back to you to assess the job and arrange a visit.",
    },
  },

  "san-juan-de-alicante": {
    name: "San Juan de Alicante",
    slug: "san-juan-de-alicante",
    seo: {
      title: "Blind Repair in San Juan de Alicante",
      description:
        "Blind fitter in San Juan de Alicante. We repair blinds and install aluminium blinds and made-to-measure fly screens. We also motorise.",
    },
    hero: {
      title: "Blind Repair in San Juan de Alicante",
      badge: "Regular service in San Juan de Alicante",
    },
    summary: "Repairs, aluminium, fly screens and motorisation for homes and residents' communities.",
    intro:
      "Persianas Bayres works regularly in San Juan de Alicante (Sant Joan d’Alacant), both in private homes and for residents' communities. We repair blinds, install aluminium blinds, fit made-to-measure fly screens and motorise existing blinds.\n\nBefore recommending a repair or a replacement, we check the condition of the blind and explain the options. If several homes need something similar, we can look at the building's work as a whole.",
    localContext: {
      title: "What you should know about San Juan de Alicante",
      points: [
        "We work in private homes and for residents' communities.",
        "Visits are arranged around the address and the team's availability.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "What services do you offer in San Juan de Alicante?",
        answer:
          "We repair blinds, install aluminium blinds, fit made-to-measure fly screens and motorise existing blinds.",
      },
      {
        question: "Do you repair wooden blinds?",
        answer: WOOD_ANSWER,
      },
      {
        question: "How long does it take you to get here?",
        answer:
          "It depends on the address, the traffic and our availability. Tell us the area and what work you need so we can confirm when we can come.",
      },
      {
        question: "Do you work with residents' communities?",
        answer:
          "Yes. We can check several blinds in the same building and quote for the work together.",
      },
    ],
    cta: {
      title: "Need a blind repaired in San Juan de Alicante?",
      subtitle:
        "Tell us what's happening and whether it's a private home or a residents' community. We'll look at your enquiry and let you know the next steps.",
    },
  },

  "playa-san-juan": {
    name: "Playa de San Juan",
    slug: "playa-san-juan",
    seo: {
      title: "Blind Repair in Playa de San Juan",
      description:
        "Blind repair in Playa de San Juan. Aluminium blind installation, made-to-measure fly screens and motorisation.",
    },
    hero: {
      title: "Blind Repair in Playa de San Juan",
      badge: "Service in Playa de San Juan",
    },
    summary: "Repairs and mechanism checks for flats and residents' communities by the sea.",
    intro:
      "In Playa de San Juan we work in flats and for residents' communities, including multi-storey buildings. We repair blinds, install aluminium blinds, fit made-to-measure fly screens and motorise existing blinds.\n\nThe sea air can affect the condition of the mechanisms over time. We check each blind before recommending a repair or a replacement, and arrange the visit around the address and our availability.",
    localContext: {
      title: "What you should know about Playa de San Juan",
      points: [
        "We work in private homes and for residents' communities.",
        "On blinds exposed to the coastal air, we check the straps and mechanisms before suggesting a solution.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "Does the sea air affect blinds?",
        answer:
          "It can add to the wear on some components. We check the blind and its mechanisms to work out what repair it needs; the solution depends on each installation.",
      },
      {
        question: "Do you repair wooden blinds?",
        answer: WOOD_ANSWER,
      },
      {
        question: "When can you come out in Playa de San Juan?",
        answer:
          "It depends on the address and our schedule. Tell us what you need so we can confirm when we can come.",
      },
    ],
    cta: {
      title: "Got a blind that needs checking in Playa de San Juan?",
      subtitle:
        "Tell us whether you need a repair, a fly screen or motorisation, and which building or area the property is in.",
    },
  },

  "el-campello": {
    name: "El Campello",
    slug: "el-campello",
    seo: {
      title: "Blind Repair in El Campello",
      description:
        "Blind repair in El Campello. Aluminium blind installation, fly screens and motorisation for private homes.",
    },
    hero: {
      title: "Blind Repair in El Campello",
      badge: "Regular service in El Campello",
    },
    summary: "Repairs, aluminium, fly screens and motorisation, including Coveta Fumà and Fabraquer.",
    intro:
      "In El Campello we work in flats and detached houses, both main residences and holiday homes. We repair blinds, install aluminium models, fit made-to-measure fly screens and motorise existing blinds.\n\nIn homes with large blinds, motorisation can make them easier to use. We first check the size and the mechanism to confirm which options suit the installation.",
    localContext: {
      title: "What you should know about El Campello",
      points: [
        "We work in all kinds of homes across the municipality.",
        "We also cover Coveta Fumà and Fabraquer.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "Do you repair wooden blinds?",
        answer: WOOD_ANSWER,
      },
      {
        question: "Do you cover Coveta Fumà and Fabraquer?",
        answer:
          "Yes. We also work in these parts of El Campello. Visits are arranged around the address and our availability.",
      },
      {
        question: "Can large blinds be motorised?",
        answer:
          "In many cases motorisation is an option. We check the size, condition and mechanism before confirming the solution.",
      },
    ],
    cta: {
      title: "Need help with a blind in El Campello?",
      subtitle:
        "Tell us which part of El Campello the property is in and what needs checking. We'll get back to you to assess the job.",
    },
  },

  mutxamel: {
    name: "Mutxamel",
    slug: "mutxamel",
    seo: {
      title: "Blind Repair in Mutxamel",
      description:
        "Blind fitter in Mutxamel, where we're based. Repairs, aluminium installation, made-to-measure fly screens and motorisation.",
    },
    hero: {
      title: "Blind Repair in Mutxamel",
      badge: "Our base is in Mutxamel",
    },
    summary: "Our base: repairs, aluminium, fly screens and motorisation.",
    intro:
      "Mutxamel is Persianas Bayres' base in Alicante. Julián has more than 30 years' experience in the trade and has worked in the area since 2023, together with the Persianas Bayres team.\n\nWe work on homes of different ages and types. We repair blinds, install aluminium blinds, fit made-to-measure fly screens and motorise existing systems. We check the installation before recommending a change.",
    localContext: {
      title: "What you should know about Mutxamel",
      points: [
        "Our base is in Mutxamel.",
        "We work on homes of different ages and with different blind systems.",
        "We also work in Bonalba.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "What services do you offer in Mutxamel?",
        answer:
          "We repair blinds, install aluminium models, fit made-to-measure fly screens and motorise existing blinds.",
      },
      {
        question: "Do you repair wooden blinds?",
        answer: WOOD_ANSWER,
      },
      {
        question: "When can you deal with a fault?",
        answer:
          "It depends on the type of job and our availability. Tell us what's happened and we'll confirm the scheduling options.",
      },
      {
        question: "Do you work in Bonalba?",
        answer:
          "Yes. We take enquiries in Bonalba; visits are arranged around the address and our availability.",
      },
    ],
    cta: {
      title: "Live in Mutxamel?",
      subtitle:
        "Tell us what's wrong with the blind or what you need installed. We'll look at your case and advise you on the options.",
    },
  },

  alicante: {
    name: "Alicante",
    slug: "alicante",
    seo: {
      title: "Blind Repair in Alicante",
      description:
        "Blind repair in Alicante. Aluminium blind installation, made-to-measure fly screens and motorisation for homes and residents' communities.",
    },
    hero: {
      title: "Blind Repair in Alicante",
      badge: "Service in Alicante city",
    },
    summary: "Repairs, aluminium, fly screens and motorisation for flats and residents' communities.",
    intro:
      "In Alicante city we work in private flats and for residents' communities. With such a mix of buildings we come across many types of blind, so we check each installation before suggesting a repair or a replacement.\n\nWe repair blinds, install aluminium blinds, fit made-to-measure fly screens and motorise existing blinds. We cover the city from our base in Mutxamel, including neighbourhoods such as Villafranqueza, La Albufereta and Cabo de las Huertas. Visits are arranged around the address and our availability.",
    localContext: {
      title: "What you should know about Alicante",
      points: [
        "We work in private homes and for residents' communities.",
        "For residents' communities, we can check several blinds in the building and quote for the work as a whole.",
        "Work on upper floors is planned around access and safety conditions.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "Do you repair blinds in upper-floor flats in Alicante?",
        answer:
          "Yes. We look at the fault, the height and the access before confirming how to carry out the job.",
      },
      {
        question: "Do you repair old wooden blinds?",
        answer:
          "Yes. We do repairs such as replacing the cord or strap, the strap winder and the axle. We don't install new wooden blinds, but we can look at replacing an existing one with an aluminium or PVC blind.",
      },
      {
        question: "Do you work with residents' communities?",
        answer:
          "Yes. We can check several blinds in the same building and quote for the work together.",
      },
      {
        question: "When can you come out in Alicante?",
        answer:
          "It depends on the address and our schedule. Tell us what's happening and which neighbourhood the property is in, and we'll confirm the options.",
      },
    ],
    cta: {
      title: "Need a blind checked in Alicante?",
      subtitle:
        "Tell us the neighbourhood, the type of blind and what the problem is. We'll look at your enquiry and advise you on the next steps.",
    },
  },

  busot: {
    name: "Busot",
    slug: "busot",
    seo: {
      title: "Blind Repair in Busot",
      description:
        "Blind fitter in Busot: we repair blinds and install aluminium blinds, made-to-measure fly screens and motorisation for homes.",
    },
    hero: {
      title: "Blind Repair in Busot",
      badge: "Service in Busot and inland Alicante",
    },
    summary: "Homes and villas: repairs, aluminium, fly screens and motorisation.",
    intro:
      "In Busot we work in homes and villas, including repairs, aluminium blind installation, made-to-measure fly screens and motorisation.\n\nIn homes with very large blinds, we check the size and the condition of the mechanism before assessing a repair or motorisation. If you're renovating, we can advise you on an aluminium installation suited to each opening.",
    localContext: {
      title: "What you should know about Busot",
      points: [
        "We work in homes in the municipality and the surrounding area.",
        "For large blinds, we check measurements and mechanisms before quoting.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "Do you install blinds in homes being renovated?",
        answer:
          "Yes. We install aluminium blinds and, if you prefer, PVC ones. We check the measurements and features of each opening before suggesting a solution.",
      },
      {
        question: "Do you repair wooden blinds?",
        answer: WOOD_ANSWER,
      },
      {
        question: "When can you come out in Busot?",
        answer:
          "The date depends on the address and the team's availability. Get in touch and we'll confirm the options.",
      },
    ],
    cta: {
      title: "Renovating, or need a blind repaired in Busot?",
      subtitle:
        "Tell us whether it's a repair, a replacement or a new installation. We'll look at the property's features and advise you.",
    },
  },

  benidorm: {
    name: "Benidorm",
    slug: "benidorm",
    hero: {
      title: "Blind Repair in Benidorm",
      badge: "On request",
    },
    summary: "Service on request, especially for residents' communities and multiple flats.",
    intro:
      "Benidorm is outside our regular service area, but we take enquiries, especially from residents' communities or owners of several flats at once.\n\nFor a small one-off repair, tell us about it and we'll see whether we can coordinate it with other visits.",
    localContext: {
      title: "What we know about Benidorm",
      points: [
        "Outside our regular service area: on request.",
        "We work with residents' communities and private homes.",
        "For small jobs, we see whether we can coordinate them with other visits.",
      ],
    },
    servicesOffered: [
      {
        icon: "persianas",
        title: "Blind repair",
        description: "Straps, cords, spindles and motors replaced, on request.",
      },
      {
        icon: "mosquiteras",
        title: "Made-to-measure fly screens",
        description: "Pleated, roller and fixed, on request.",
      },
      {
        icon: "electricidad",
        title: "Motorisation",
        description: "We automate existing blinds, on request.",
      },
    ],
    faq: [
      {
        question: "Do you come out to Benidorm even though it's far from your base?",
        answer: "Yes, on request: tell us about the job and we'll let you know whether we can arrange it.",
      },
      {
        question: "Do you work with residents' communities with several flats?",
        answer: "Yes. Tell us how many units need checking and we'll see how to arrange the visit.",
      },
      {
        question: "Do you speak English in Benidorm?",
        answer: "Yes, no problem.",
      },
    ],
    cta: {
      title: "Need help in Benidorm?",
      subtitle: "Tell us about your flat or building and we'll let you know if we can come out.",
    },
  },

  javea: {
    name: "Jávea",
    slug: "javea",
    hero: {
      title: "Blind Repair in Jávea",
      badge: "On request",
    },
    summary: "Service on request for larger jobs.",
    intro:
      "Jávea sits outside our usual working area, on the northern coast of the province, but we take on enquiries for larger jobs: full installations of blinds and fly screens, or multi-property projects.\n\nIf your enquiry fits that description, message us with what you need (how many windows, what type of blind, whether it's a home or a residents' community) and we'll work out how to arrange a visit. For small one-off repairs, the trip usually isn't worth it.",
    localContext: {
      title: "How we work in Jávea",
      points: [
        "Service on request: we assess each case before committing to a visit.",
        "Geared to larger projects: full installations or several properties.",
        "Blinds, fly screens and motorisation: made-to-measure installation and replacement.",
      ],
    },
    servicesOffered: [
      {
        icon: "persianas",
        title: "Blind installation",
        description: "Full projects, subject to prior enquiry.",
      },
      {
        icon: "mosquiteras",
        title: "Made-to-measure fly screens",
        description: "For local properties, on request.",
      },
    ],
    faq: [
      {
        question: "Do you work in Jávea?",
        answer:
          "On request, mostly for full installations or multi-property projects. For small one-off repairs, the trip doesn't always make sense.",
      },
      {
        question: "Is there an English-speaking service in Jávea?",
        answer: "Yes, we work in both Spanish and English.",
      },
    ],
    cta: {
      title: "Got a project in Jávea?",
      subtitle: "Tell us what you need and we'll see if we can help.",
    },
  },

  altea: {
    name: "Altea",
    slug: "altea",
    hero: {
      title: "Blind Repair in Altea",
      badge: "On request",
    },
    summary: "Service on request for larger jobs.",
    intro:
      "Altea has a very particular traditional architecture: houses with wooden blinds alongside more modern aluminium installations. On wooden blinds we carry out repairs such as replacing cords, strap winders and spindles; we don't install new wooden blinds, and if they need replacing we recommend swapping them for aluminium or PVC.\n\nAltea is outside our usual working area, so we take on enquiries on request, prioritising full installations or renovation projects over small one-off repairs. If you've got a traditionally built property, send us the details.",
    localContext: {
      title: "What we know about Altea",
      points: [
        "Traditional architecture with a mix of wooden and aluminium blinds.",
        "Service on request, prioritising installation or renovation projects.",
      ],
    },
    servicesOffered: [
      {
        icon: "persianas",
        title: "Blind repair",
        description: "Repairs on wooden, aluminium and PVC blinds. For replacements, we fit aluminium or PVC.",
      },
      {
        icon: "mosquiteras",
        title: "Made-to-measure fly screens",
        description: "On request.",
      },
    ],
    faq: [
      {
        question: "Do you work with wooden blinds in Altea?",
        answer:
          "Yes. We carry out repairs such as replacing cords, strap winders and spindles. We don't install new wooden blinds. If the blind needs replacing, we recommend swapping it for an aluminium or PVC one.",
      },
      {
        question: "Do you take on small jobs in Altea?",
        answer:
          "We prioritise full installations or renovation projects. For smaller cases, send us the details and we'll see if we can coordinate.",
      },
    ],
    cta: {
      title: "Got a traditional property in Altea?",
      subtitle: "Tell us about the condition of your blinds.",
    },
  },

  villajoyosa: {
    name: "Villajoyosa",
    slug: "villajoyosa",
    seo: {
      title: "Blind Repair in Villajoyosa",
      description:
        "Blind fitter in Villajoyosa: we repair blinds, assess non-standard sizes and install aluminium blinds and fly screens.",
    },
    hero: {
      title: "Blind Repair in Villajoyosa",
      badge: "Regular service in Villajoyosa",
    },
    summary: "Old town and newer homes: repairs, aluminium, fly screens and motorisation.",
    intro:
      "In Villajoyosa we work on homes in the old town and in newer developments. We repair blinds, install aluminium blinds, fit made-to-measure fly screens and motorise existing blinds.\n\nIn homes with unusual openings or sizes, we check the installation before suggesting a solution. That way we can confirm which repair or replacement is viable in each case.",
    localContext: {
      title: "What you should know about Villajoyosa",
      points: [
        "We work on homes of different ages and types.",
        "Measurements and compatibility are checked before we recommend an installation or replacement.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "Can you work on blinds from different periods?",
        answer:
          "Yes. We check the system and the condition of each blind before telling you which repair or replacement is viable.",
      },
      {
        question: "Do you repair wooden blinds?",
        answer: WOOD_ANSWER,
      },
      {
        question: "When can you come out in Villajoyosa?",
        answer:
          "It depends on the address and our schedule. Tell us where the property is and what you need, and we'll confirm the options.",
      },
      {
        question: "Can you work with non-standard sizes?",
        answer:
          "We first check the opening and the installation. Then we tell you which options could work; whether it's viable depends on each case.",
      },
    ],
    cta: {
      title: "Need a blind checked in Villajoyosa?",
      subtitle:
        "Tell us where the property is and whether the measurements or mechanism have anything unusual about them. We'll advise you on the next steps.",
    },
  },
};
