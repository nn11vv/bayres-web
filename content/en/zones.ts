import { LOCATIONS } from "@/lib/constants";
import type { ZoneContent } from "@/lib/types";

const COPY: Record<string, { name: string; description: string }> = {
  "san-vicente-del-raspeig": {
    // TODO: generic content — replace with real local detail before publishing.
    name: "San Vicente del Raspeig",
    description: "Regular service, just next to our Mutxamel base.",
  },
  "san-juan-de-alicante": {
    // TODO: generic content — replace with real local detail before publishing.
    name: "San Juan de Alicante (Sant Joan d'Alacant)",
    description: "Regular service in the municipality, next to Playa de San Juan.",
  },
  "playa-san-juan": {
    name: "Playa de San Juan",
    description: "Our busiest area: flats and residents' associations by the sea.",
  },
  "el-campello": {
    name: "El Campello",
    description: "Blinds, fly screens and more for homes and apartments.",
  },
  mutxamel: {
    name: "Mutxamel",
    description: "Our home base since 2023.",
  },
  alicante: {
    name: "Alicante",
    description: "Coverage across the whole city and its neighbourhoods.",
  },
  busot: {
    name: "Busot",
    description: "Regular service in the village and surrounding area.",
  },
  benidorm: {
    name: "Benidorm",
    description: "On request: ask about availability, no obligation.",
  },
  javea: {
    name: "Jávea (Xàbia)",
    description: "On request: ask about availability, no obligation.",
  },
  altea: {
    name: "Altea",
    description: "On request: ask about availability, no obligation.",
  },
  villajoyosa: {
    name: "Villajoyosa",
    description: "Fishing town with a historic old quarter. Regular service.",
  },
};

export const zones: ZoneContent[] = LOCATIONS.map((location) => ({
  slug: location.slug,
  name: COPY[location.slug].name,
  description: COPY[location.slug].description,
  coordinates: location.coordinates,
}));
