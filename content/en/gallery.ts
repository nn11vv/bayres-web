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
      width: 1600,
      height: 1067,
      alt: "Blind repair parts: pulley, new strap, strap winder and shaft adapter",
      services: ["persianas"],
    },
    {
      src: "/fotos/taller-herramientas-persianista-alicante-01.webp",
      width: 1200,
      height: 1600,
      alt: "Workbench with a drill, hammer and toolbox set up for a job",
    },
  ],
};
