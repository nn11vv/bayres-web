import PhotoGrid from "@/components/ui/PhotoGrid";
import RevealSection from "@/components/ui/RevealSection";
import { getContent } from "@/lib/i18n";
import type { GalleryContent, Locale } from "@/lib/types";

export default async function Gallery({ locale }: { locale: Locale }) {
  const gallery = await getContent<GalleryContent>(locale, "gallery");

  if (gallery.photos.length === 0) {
    return null;
  }

  return (
    <section className="px-4 py-24 sm:px-6 sm:py-28">
      <RevealSection className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-sm font-medium uppercase tracking-wide text-primary-bright">
            {gallery.label}
          </span>
          <h2 className="mt-2 font-heading text-3xl text-white sm:text-4xl">{gallery.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/70">{gallery.subtitle}</p>
        </div>
        <PhotoGrid photos={gallery.photos} className="mt-10" />
      </RevealSection>
    </section>
  );
}
