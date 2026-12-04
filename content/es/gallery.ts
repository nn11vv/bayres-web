import type { GalleryContent } from "@/lib/types";

export const gallery: GalleryContent = {
  label: "Trabajos",
  title: "Nuestro trabajo",
  subtitle: "Fotos reales de nuestro día a día.",
  serviceTitle: "Nuestro trabajo",
  photos: [
    {
      src: "/fotos/equipo-bayres-montando-persiana-alicante-01.webp",
      width: 1600,
      height: 1067,
      alt: "Dos miembros del equipo de Persianas Bayres montando el eje de una persiana en el cajón",
      objectPosition: "50% 20%",
      services: ["persianas"],
    },
    {
      src: "/fotos/motorizacion-persiana-app-movil-alicante-01.webp",
      width: 1600,
      height: 1067,
      alt: "Persiana enrollable de aluminio motorizada, manejada desde una app en el móvil",
      services: ["persianas"],
    },
    {
      src: "/fotos/reparacion-persiana-recambios-polea-cinta-01.webp",
      home: false,
      width: 1600,
      height: 1067,
      alt: "Recambios para reparar una persiana: polea, cinta nueva, recogedor y adaptador del eje",
      services: ["persianas"],
    },
    {
      src: "/fotos/taller-herramientas-persianista-alicante-01.webp",
      home: false,
      width: 1200,
      height: 1600,
      alt: "Banco de trabajo con taladro, martillo y caja de herramientas preparados para un trabajo",
    },
  ],
  // Home gallery shows the photos without home: false, then these clips
  // (last two tiles). Both are 9:16 — see components/home/Gallery.tsx.
  videos: [
    {
      src: "/videos/persiana-motorizada-bajando-vivienda-v1.mp4",
      poster: "/videos/persiana-motorizada-bajando-vivienda-v1.webp",
      width: 720,
      height: 1280,
      label: "Persiana enrollable motorizada de aluminio bajando en una vivienda",
    },
    {
      src: "/videos/mosquitera-plisada-puerta-corredera-v1.mp4",
      poster: "/videos/mosquitera-plisada-puerta-corredera-v1.webp",
      width: 720,
      height: 1280,
      label: "Mosquitera plisada en una puerta corredera de una vivienda",
      services: ["mosquiteras"],
    },
  ],
};
