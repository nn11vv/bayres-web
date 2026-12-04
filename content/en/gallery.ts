import type { GalleryContent } from "@/lib/types";

export const gallery: GalleryContent = {
  label: "Our work",
  title: "On the job",
  subtitle: "Real photos from our day-to-day work.",
  serviceTitle: "Our work",
  photos: [
    {
      src: "/fotos/equipo-bayres-montando-persiana-alicante-01.webp",
      width: 1600,
      height: 1067,
      alt: "Two members of the Persianas Bayres team fitting a blind shaft inside the roller box",
      objectPosition: "50% 20%",
      services: ["persianas"],
    },
    {
      src: "/fotos/motorizacion-persiana-app-movil-alicante-01.webp",
      width: 1600,
      height: 1067,
      alt: "Motorised aluminium roller blind being operated from a phone app",
      services: ["persianas"],
    },
    {
      src: "/fotos/reparacion-persiana-recambios-polea-cinta-01.webp",
      home: false,
      width: 1600,
      height: 1067,
      alt: "Blind repair parts: pulley, new strap, strap winder and shaft adapter",
      services: ["persianas"],
    },
    {
      src: "/fotos/taller-herramientas-persianista-alicante-01.webp",
      home: false,
      width: 1200,
      height: 1600,
      alt: "Workbench with a drill, hammer and toolbox set up for a job",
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
      label: "Motorised aluminium roller shutter lowering on a house",
    },
    {
      src: "/videos/mosquitera-plisada-puerta-corredera-v1.mp4",
      poster: "/videos/mosquitera-plisada-puerta-corredera-v1.webp",
      width: 720,
      height: 1280,
      label: "Pleated fly screen on a sliding door in a home",
      services: ["mosquiteras"],
    },
  ],
};
