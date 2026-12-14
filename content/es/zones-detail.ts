import type { ZoneDetailContent, ZoneSlug } from "@/lib/types";

// Mismas cuatro tarjetas en las ocho zonas habituales (textos SEO 2026).
// Madera: se trabaja sobre cuerda o cinta, recogedor y eje (no se repara la
// persiana como tal) y no se instalan nuevas; se puede valorar cambiarla
// por aluminio o PVC. Se instala aluminio, y PVC si el cliente lo pide.
const SERVICES: ZoneDetailContent["servicesOffered"] = [
  {
    icon: "persianas",
    title: "Reparación de persianas",
    description:
      "Reparamos persianas de distintos tipos. En las de madera realizamos trabajos como el cambio de cuerda o cinta, recogedor y eje. No instalamos persianas nuevas de madera.",
  },
  {
    icon: "persianas",
    title: "Instalación de aluminio y PVC",
    description:
      "Instalamos persianas de aluminio y, si lo prefieres, de PVC. Si tienes una persiana de madera y quieres renovarla, podemos revisar la instalación y valorar su sustitución por una de aluminio o de PVC.",
  },
  {
    icon: "mosquiteras",
    title: "Mosquiteras a medida",
    description:
      "Instalamos mosquiteras enrollables, plisadas y fijas, adaptadas a las medidas de ventanas y puertas.",
  },
  {
    icon: "electricidad",
    title: "Motorización",
    description:
      "Motorizamos persianas existentes. Revisamos el sistema para valorar si se puede adaptar y qué solución necesita.",
  },
];

export const zonesDetail: Record<ZoneSlug, ZoneDetailContent> = {
  "san-vicente-del-raspeig": {
    name: "San Vicente del Raspeig",
    slug: "san-vicente-del-raspeig",
    seo: {
      title: "Persianista en San Vicente del Raspeig",
      description:
        "Persianista en San Vicente del Raspeig. Reparación, persianas de aluminio, mosquiteras a medida y motorización.",
    },
    hero: {
      title: "Persianista en San Vicente del Raspeig",
      badge: "Servicio habitual en San Vicente del Raspeig",
    },
    summary: "Reparación, aluminio, mosquiteras y motorización en pisos y viviendas unifamiliares.",
    intro:
      "San Vicente del Raspeig es una de nuestras zonas habituales. Atendemos pisos y viviendas unifamiliares, revisando cada persiana antes de recomendar una reparación o una sustitución.\n\nReparamos persianas, instalamos persianas de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes. La visita se coordina según la dirección y la disponibilidad del equipo.",
    localContext: {
      title: "Lo que debes saber de San Vicente del Raspeig",
      points: [
        "Trabajamos en pisos y viviendas unifamiliares.",
        "Antes de proponer un cambio, comprobamos el estado de la persiana y las características de la instalación.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿Qué trabajos realizáis en San Vicente del Raspeig?",
        answer:
          "Reparamos persianas, instalamos modelos de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes. La solución depende de cada instalación.",
      },
      {
        question: "¿Reparáis persianas de madera?",
        answer:
          "Sí. Hacemos cambios de cuerda o cinta, recogedor y eje. No instalamos persianas nuevas de madera; podemos valorar cambiar una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Atendéis pisos y viviendas unifamiliares?",
        answer: "Sí. Trabajamos en ambos tipos de vivienda en San Vicente del Raspeig.",
      },
      {
        question: "¿Cuándo podéis venir?",
        answer:
          "Depende de la dirección y de la disponibilidad. Cuéntanos qué trabajo necesitas para que podamos confirmar cuándo atenderte.",
      },
    ],
    cta: {
      title: "¿Necesitas ayuda con una persiana en San Vicente?",
      subtitle:
        "Cuéntanos qué tipo de vivienda es y qué necesitas reparar o instalar. Te responderemos para valorar el trabajo y coordinar una visita.",
    },
  },

  "san-juan-de-alicante": {
    name: "San Juan de Alicante",
    slug: "san-juan-de-alicante",
    seo: {
      title: "Persianista en San Juan de Alicante",
      description:
        "Persianista en San Juan de Alicante. Reparamos persianas, instalamos persianas de aluminio y mosquiteras a medida. También motorizamos.",
    },
    hero: {
      title: "Persianista en San Juan de Alicante",
      badge: "Servicio habitual en San Juan de Alicante",
    },
    summary: "Reparación, aluminio, mosquiteras y motorización para viviendas y comunidades.",
    intro:
      "En Persianas Bayres trabajamos habitualmente en San Juan de Alicante (Sant Joan d’Alacant), tanto en viviendas particulares como en comunidades de vecinos. Reparamos persianas, instalamos persianas de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes.\n\nAntes de recomendar una reparación o un cambio, revisamos el estado de la persiana y explicamos las opciones. Si hay varias viviendas con una necesidad similar, podemos valorar los trabajos de la comunidad en conjunto.",
    localContext: {
      title: "Lo que debes saber de San Juan de Alicante",
      points: [
        "Atendemos viviendas particulares y comunidades.",
        "La visita se coordina según la dirección y la disponibilidad del equipo.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿Qué servicios ofrecéis en San Juan de Alicante?",
        answer:
          "Reparamos persianas, instalamos persianas de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes.",
      },
      {
        question: "¿Reparáis persianas de madera?",
        answer:
          "Sí. Podemos cambiar la cuerda o cinta, el recogedor y el eje. No instalamos persianas nuevas de madera; podemos valorar sustituir una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Cuánto tardáis en llegar?",
        answer:
          "Depende de la dirección, el tráfico y la disponibilidad. Indícanos la zona y qué trabajo necesitas para confirmar cuándo podemos atenderte.",
      },
      {
        question: "¿Trabajáis con comunidades de vecinos?",
        answer:
          "Sí. Podemos revisar varias persianas del mismo edificio y valorar el trabajo de forma conjunta.",
      },
    ],
    cta: {
      title: "¿Necesitas reparar una persiana en San Juan de Alicante?",
      subtitle:
        "Cuéntanos qué ocurre y si se trata de una vivienda particular o de una comunidad. Revisaremos la consulta y te indicaremos los siguientes pasos.",
    },
  },

  "playa-san-juan": {
    name: "Playa de San Juan",
    slug: "playa-san-juan",
    seo: {
      title: "Persianista en Playa de San Juan",
      description:
        "Reparación de persianas en Playa de San Juan. Instalación de persianas de aluminio, mosquiteras a medida y motorización.",
    },
    hero: {
      title: "Persianista en Playa de San Juan",
      badge: "Servicio en Playa de San Juan",
    },
    summary: "Reparación y revisión de mecanismos en pisos y comunidades junto al mar.",
    intro:
      "En Playa de San Juan atendemos pisos y comunidades de vecinos, incluidos edificios de varias plantas. Reparamos persianas, instalamos persianas de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes.\n\nLa exposición al ambiente marítimo puede influir en el estado de los mecanismos con el paso del tiempo. Revisamos cada persiana antes de recomendar una reparación o una sustitución y coordinamos la visita según la dirección y la disponibilidad.",
    localContext: {
      title: "Lo que debes saber de Playa de San Juan",
      points: [
        "Trabajamos en viviendas particulares y comunidades de vecinos.",
        "En persianas expuestas al ambiente costero, revisamos el estado de cintas y mecanismos antes de proponer una solución.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿La exposición al ambiente marítimo afecta a las persianas?",
        answer:
          "Puede influir en el desgaste de algunos componentes. Revisamos la persiana y sus mecanismos para determinar qué reparación necesita; la solución depende de cada instalación.",
      },
      {
        question: "¿Reparáis persianas de madera?",
        answer:
          "Sí. Podemos cambiar la cuerda o cinta, el recogedor y el eje. No instalamos persianas nuevas de madera; podemos valorar sustituir una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Cuándo podéis atenderme en Playa de San Juan?",
        answer:
          "La disponibilidad depende de la dirección y de la agenda. Cuéntanos qué necesitas para que podamos confirmarte cuándo atenderte.",
      },
    ],
    cta: {
      title: "¿Tienes una persiana que revisar en Playa de San Juan?",
      subtitle:
        "Cuéntanos si necesitas una reparación, una mosquitera o motorización, y en qué edificio o zona está la vivienda.",
    },
  },

  "el-campello": {
    name: "El Campello",
    slug: "el-campello",
    seo: {
      title: "Persianista en El Campello",
      description:
        "Reparación de persianas en El Campello. Instalación de persianas de aluminio, mosquiteras y motorización para viviendas particulares.",
    },
    hero: {
      title: "Persianista en El Campello",
      badge: "Servicio habitual en El Campello",
    },
    summary: "Reparación, aluminio, mosquiteras y motorización, también en Coveta Fumà y Fabraquer.",
    intro:
      "En El Campello trabajamos en pisos y viviendas unifamiliares, tanto de residencia habitual como de temporada. Reparamos persianas, instalamos modelos de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes.\n\nEn viviendas con persianas grandes, la motorización puede facilitar su uso. Primero revisamos las medidas y el mecanismo para confirmar qué opciones encajan con la instalación.",
    localContext: {
      title: "Lo que debes saber de El Campello",
      points: [
        "Atendemos distintos tipos de vivienda en el municipio.",
        "También ofrecemos servicio en Coveta Fumà y Fabraquer.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿Reparáis persianas de madera?",
        answer:
          "Sí. Podemos cambiar la cuerda o cinta, el recogedor y el eje. No instalamos persianas nuevas de madera; podemos valorar sustituir una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Atendéis Coveta Fumà y Fabraquer?",
        answer:
          "Sí. También trabajamos en estas zonas de El Campello. La visita se coordina según la dirección y la disponibilidad.",
      },
      {
        question: "¿Se pueden motorizar persianas grandes?",
        answer:
          "En muchos casos se puede valorar la motorización. Revisamos el tamaño, el estado y el mecanismo antes de confirmar la solución.",
      },
    ],
    cta: {
      title: "¿Necesitas ayuda con una persiana en El Campello?",
      subtitle:
        "Indícanos en qué zona está la vivienda y qué necesitas revisar. Te responderemos para valorar el trabajo.",
    },
  },

  mutxamel: {
    name: "Mutxamel",
    slug: "mutxamel",
    seo: {
      title: "Persianista en Mutxamel",
      description:
        "Persianista en Mutxamel, donde tenemos nuestra base. Reparación, instalación de aluminio, mosquiteras a medida y motorización.",
    },
    hero: {
      title: "Persianista en Mutxamel",
      badge: "Nuestra base está en Mutxamel",
    },
    summary: "Nuestra base: reparación, aluminio, mosquiteras y motorización.",
    intro:
      "Mutxamel es la base de Persianas Bayres en Alicante. Julián cuenta con más de 30 años de experiencia en el oficio y trabaja en la zona desde 2023, junto con el equipo de Persianas Bayres.\n\nAtendemos viviendas de distintas épocas y características. Reparamos persianas, instalamos persianas de aluminio, colocamos mosquiteras a medida y motorizamos sistemas existentes. Revisamos la instalación antes de recomendar un cambio.",
    localContext: {
      title: "Lo que debes saber de Mutxamel",
      points: [
        "Nuestra base está en Mutxamel.",
        "Atendemos viviendas de distintas épocas y sistemas de persiana.",
        "También trabajamos en Bonalba.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿Qué servicios realizáis en Mutxamel?",
        answer:
          "Reparamos persianas, instalamos modelos de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes.",
      },
      {
        question: "¿Reparáis persianas de madera?",
        answer:
          "Sí. Podemos cambiar la cuerda o cinta, el recogedor y el eje. No instalamos persianas nuevas de madera; podemos valorar sustituir una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Cuándo podéis atender una avería?",
        answer:
          "Depende del tipo de trabajo y de la disponibilidad. Cuéntanos qué ha ocurrido y te confirmaremos las opciones de agenda.",
      },
      {
        question: "¿Trabajáis en Bonalba?",
        answer:
          "Sí. Atendemos solicitudes en Bonalba; la visita se coordina según la dirección y la disponibilidad.",
      },
    ],
    cta: {
      title: "¿Vives en Mutxamel?",
      subtitle:
        "Cuéntanos qué problema tiene la persiana o qué instalación necesitas. Revisaremos el caso y te orientaremos sobre las opciones.",
    },
  },

  alicante: {
    name: "Alicante",
    slug: "alicante",
    seo: {
      title: "Persianista en Alicante",
      description:
        "Reparación de persianas en Alicante. Instalación de aluminio, mosquiteras a medida y motorización en viviendas y comunidades.",
    },
    hero: {
      title: "Persianista en Alicante",
      badge: "Servicio en Alicante ciudad",
    },
    summary: "Reparación, aluminio, mosquiteras y motorización en pisos y comunidades.",
    intro:
      "En Alicante ciudad trabajamos en pisos particulares y comunidades de vecinos. La variedad de edificios hace que encontremos distintos tipos de persiana; revisamos cada instalación para proponer una reparación o un cambio adecuado.\n\nReparamos persianas, instalamos persianas de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes. Atendemos la ciudad desde nuestra base en Mutxamel, incluidos barrios como Villafranqueza, La Albufereta y Cabo de las Huertas. La visita se coordina según la dirección y la disponibilidad.",
    localContext: {
      title: "Lo que debes saber de Alicante",
      points: [
        "Atendemos viviendas particulares y comunidades de vecinos.",
        "Para comunidades, podemos revisar varias persianas del edificio y valorar el trabajo en conjunto.",
        "La atención en pisos altos se organiza según las condiciones de acceso y seguridad.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿Reparáis persianas en pisos altos de Alicante?",
        answer:
          "Sí. Valoramos la avería, la altura y las condiciones de acceso antes de confirmar cómo realizar el trabajo.",
      },
      {
        question: "¿Reparáis persianas de madera antiguas?",
        answer:
          "Sí. Hacemos reparaciones como cambios de cuerda o cinta, recogedor y eje. No instalamos persianas nuevas de madera; podemos valorar sustituir una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Trabajáis con comunidades de vecinos?",
        answer:
          "Sí. Podemos revisar varias persianas del mismo edificio y valorar los trabajos de forma conjunta.",
      },
      {
        question: "¿Cuándo podéis atenderme en Alicante?",
        answer:
          "La disponibilidad depende de la dirección y de la agenda. Cuéntanos qué ocurre y en qué barrio está la vivienda para confirmarte las opciones.",
      },
    ],
    cta: {
      title: "¿Necesitas revisar una persiana en Alicante?",
      subtitle:
        "Indícanos el barrio, el tipo de persiana y qué problema presenta. Revisaremos la consulta y te orientaremos sobre los siguientes pasos.",
    },
  },

  busot: {
    name: "Busot",
    slug: "busot",
    seo: {
      title: "Persianista en Busot",
      description:
        "Persianista en Busot: reparamos e instalamos persianas de aluminio, mosquiteras a medida y motorización para viviendas.",
    },
    hero: {
      title: "Persianista en Busot",
      badge: "Servicio en Busot y el interior de Alicante",
    },
    summary: "Viviendas y chalets: reparación, aluminio, mosquiteras y motorización.",
    intro:
      "En Busot atendemos viviendas y chalets, incluidos trabajos de reparación, instalación de persianas de aluminio, mosquiteras a medida y motorización.\n\nEn viviendas con persianas de grandes dimensiones, revisamos el tamaño y el estado del mecanismo antes de valorar una reparación o motorización. Si estás reformando, podemos orientarte sobre una instalación de aluminio adecuada a cada hueco.",
    localContext: {
      title: "Lo que debes saber de Busot",
      points: [
        "Trabajamos en viviendas del municipio y sus alrededores.",
        "Para persianas grandes, comprobamos medidas y mecanismos antes de presupuestar.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿Instaláis persianas para viviendas en reforma?",
        answer:
          "Sí. Instalamos persianas de aluminio y, si lo prefieres, de PVC. Revisamos las medidas y las características de cada hueco antes de proponer una solución.",
      },
      {
        question: "¿Reparáis persianas de madera?",
        answer:
          "Sí. Podemos cambiar la cuerda o cinta, el recogedor y el eje. No instalamos persianas nuevas de madera; podemos valorar sustituir una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Cuándo podéis atenderme en Busot?",
        answer:
          "La fecha depende de la dirección y de la disponibilidad del equipo. Consúltanos para confirmarte las opciones.",
      },
    ],
    cta: {
      title: "¿Estás reformando o necesitas reparar una persiana en Busot?",
      subtitle:
        "Cuéntanos si se trata de una reparación, una sustitución o una instalación nueva. Revisaremos las características de la vivienda y te orientaremos.",
    },
  },

  benidorm: {
    name: "Benidorm",
    slug: "benidorm",
    hero: {
      title: "Persianista en Benidorm",
      badge: "Bajo consulta",
    },
    summary: "Servicio bajo consulta, sobre todo para comunidades y varios apartamentos.",
    intro:
      "Benidorm queda fuera de nuestra zona habitual, pero atendemos consultas, sobre todo de comunidades de propietarios o de varios apartamentos a la vez.\n\nPara una reparación pequeña puntual, cuéntanos el caso y vemos si podemos coordinarla con otras visitas.",
    localContext: {
      title: "Lo que sabemos de Benidorm",
      points: [
        "Fuera de nuestra zona habitual: atendemos bajo consulta.",
        "Atendemos comunidades de propietarios y viviendas particulares.",
        "Para trabajos pequeños, vemos si podemos coordinarlos con otras visitas.",
      ],
    },
    servicesOffered: [
      {
        icon: "persianas",
        title: "Reparación de persianas",
        description: "Cambio de cintas, correas, ejes y motores, bajo consulta.",
      },
      {
        icon: "mosquiteras",
        title: "Mosquiteras a medida",
        description: "Plisadas, enrollables y fijas, bajo consulta.",
      },
      {
        icon: "electricidad",
        title: "Motorización",
        description: "Automatizamos persianas existentes, bajo consulta.",
      },
    ],
    faq: [
      {
        question: "¿Vais a Benidorm aunque esté lejos de vuestra base?",
        answer: "Sí, bajo consulta: cuéntanos el caso y te decimos si podemos coordinarlo.",
      },
      {
        question: "¿Atendéis comunidades de propietarios con varios apartamentos?",
        answer: "Sí. Cuéntanos cuántas unidades necesitan revisión y vemos cómo coordinar la visita.",
      },
      {
        question: "¿Habláis inglés en Benidorm?",
        answer: "Sí, sin problema.",
      },
    ],
    cta: {
      title: "¿Necesitas ayuda en Benidorm?",
      subtitle: "Cuéntanos tu caso, particular o comunidad, y te decimos si podemos ir.",
    },
  },

  javea: {
    name: "Jávea",
    slug: "javea",
    hero: {
      title: "Persianista en Jávea",
      badge: "Bajo consulta",
    },
    summary: "Servicio bajo consulta para trabajos grandes.",
    intro:
      "Jávea queda fuera de nuestra zona de trabajo habitual, en la costa norte de la provincia, pero atendemos consultas para trabajos de cierto tamaño: instalaciones completas de persianas y mosquiteras o proyectos de varias viviendas.\n\nSi tu consulta es de ese tipo, escríbenos contándonos qué necesitas (cuántas ventanas, qué tipo de persiana, si es vivienda o comunidad) y evaluamos cómo coordinar una visita. Para reparaciones puntuales pequeñas, el desplazamiento no suele compensar.",
    localContext: {
      title: "Cómo trabajamos en Jávea",
      points: [
        "Servicio bajo consulta: valoramos cada caso antes de comprometer una visita.",
        "Pensado para proyectos grandes: instalaciones completas o varias viviendas.",
        "Persianas, mosquiteras y motorización: instalación y sustitución a medida.",
      ],
    },
    servicesOffered: [
      {
        icon: "persianas",
        title: "Instalación de persianas",
        description: "Proyectos completos, bajo consulta previa.",
      },
      {
        icon: "mosquiteras",
        title: "Mosquiteras a medida",
        description: "Para viviendas de la zona, bajo consulta.",
      },
    ],
    faq: [
      {
        question: "¿Trabajáis en Jávea?",
        answer:
          "Bajo consulta, sobre todo para instalaciones completas o proyectos de varias viviendas. Para reparaciones puntuales pequeñas, el desplazamiento no siempre lo justifica.",
      },
      {
        question: "¿Habláis inglés en Jávea?",
        answer: "Sí, atendemos en español e inglés.",
      },
    ],
    cta: {
      title: "¿Tienes un proyecto en Jávea?",
      subtitle: "Cuéntanos qué necesitas y evaluamos si podemos ir.",
    },
  },

  altea: {
    name: "Altea",
    slug: "altea",
    hero: {
      title: "Persianista en Altea",
      badge: "Bajo consulta",
    },
    summary: "Servicio bajo consulta para trabajos grandes.",
    intro:
      "Altea tiene una arquitectura tradicional muy particular: casas con persianas de madera junto a instalaciones más modernas de aluminio. En las de madera hacemos reparaciones como el cambio de cuerdas, recogedores y ejes; no instalamos persianas de madera nuevas, y si hay que renovarlas recomendamos sustituirlas por aluminio o PVC.\n\nAltea queda fuera de nuestra zona habitual, así que atendemos consultas bajo demanda, priorizando proyectos de instalación completa o reformas antes que reparaciones puntuales pequeñas. Si tienes una vivienda de arquitectura tradicional, cuéntanos el caso con detalle.",
    localContext: {
      title: "Lo que sabemos de Altea",
      points: [
        "Arquitectura tradicional con persianas de madera y aluminio combinadas.",
        "Servicio bajo consulta, priorizando proyectos de instalación o reforma.",
      ],
    },
    servicesOffered: [
      {
        icon: "persianas",
        title: "Reparación de persianas",
        description: "Reparación de persianas de madera, aluminio y PVC. Para renovar, instalamos aluminio o PVC.",
      },
      {
        icon: "mosquiteras",
        title: "Mosquiteras a medida",
        description: "Bajo consulta previa.",
      },
    ],
    faq: [
      {
        question: "¿Trabajáis con persianas de madera en Altea?",
        answer:
          "Sí. Realizamos reparaciones como el cambio de cuerdas, recogedores y ejes. No realizamos instalaciones nuevas de estas persianas. Si la persiana necesita renovarse, recomendamos sustituirla por una de aluminio o de PVC.",
      },
      {
        question: "¿Vais a Altea para trabajos pequeños?",
        answer:
          "Priorizamos proyectos de instalación completa o reforma. Para casos puntuales, cuéntanos el detalle y vemos si podemos coordinar.",
      },
    ],
    cta: {
      title: "¿Tienes una vivienda tradicional en Altea?",
      subtitle: "Cuéntanos el estado de tus persianas.",
    },
  },

  villajoyosa: {
    name: "Villajoyosa",
    slug: "villajoyosa",
    seo: {
      title: "Persianista en Villajoyosa",
      description:
        "Persianista en Villajoyosa: reparamos persianas, valoramos medidas especiales e instalamos persianas de aluminio y mosquiteras.",
    },
    hero: {
      title: "Persianista en Villajoyosa",
      badge: "Servicio habitual en Villajoyosa",
    },
    summary: "Casco antiguo y obra reciente: reparación, aluminio, mosquiteras y motorización.",
    intro:
      "En Villajoyosa atendemos viviendas del casco antiguo y zonas de construcción más reciente. Reparamos persianas, instalamos persianas de aluminio, colocamos mosquiteras a medida y motorizamos persianas existentes.\n\nEn viviendas con huecos o medidas fuera de lo habitual, revisamos la instalación antes de proponer una solución. Así podemos confirmar qué reparación o sustitución es viable en cada caso.",
    localContext: {
      title: "Lo que debes saber de Villajoyosa",
      points: [
        "Atendemos viviendas de distintas épocas y características.",
        "Las medidas y la compatibilidad se revisan antes de recomendar una instalación o sustitución.",
      ],
    },
    servicesOffered: SERVICES,
    faq: [
      {
        question: "¿Podéis trabajar con persianas de distintas épocas?",
        answer:
          "Sí. Revisamos el sistema y el estado de cada persiana antes de indicar qué reparación o sustitución es viable.",
      },
      {
        question: "¿Reparáis persianas de madera?",
        answer:
          "Sí. Podemos cambiar la cuerda o cinta, el recogedor y el eje. No instalamos persianas nuevas de madera; podemos valorar sustituir una existente por una persiana de aluminio o de PVC.",
      },
      {
        question: "¿Cuándo podéis atenderme en Villajoyosa?",
        answer:
          "La disponibilidad depende de la dirección y de la agenda. Indícanos dónde está la vivienda y qué necesitas para confirmarte las opciones.",
      },
      {
        question: "¿Podéis trabajar con medidas no estándar?",
        answer:
          "Primero revisamos el hueco y la instalación. Después te indicamos las opciones que pueden encajar; la viabilidad depende de cada caso.",
      },
    ],
    cta: {
      title: "¿Necesitas revisar una persiana en Villajoyosa?",
      subtitle:
        "Cuéntanos dónde está la vivienda y si las medidas o el mecanismo tienen alguna particularidad. Te orientaremos sobre los siguientes pasos.",
    },
  },
};
