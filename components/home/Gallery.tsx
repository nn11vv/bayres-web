import Image from "next/image";
import RevealSection from "@/components/ui/RevealSection";
import VideoCard from "@/components/ui/VideoCard";
import { getContent } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { GalleryContent, Locale } from "@/lib/types";

// Fixed placement for 2 photos + 2 vertical (9:16) clips, so the clips are
// never squeezed into a 4:3 tile:
//  - mobile: photos full width (4:3), clips side by side at 9:16
//  - sm: photos side by side (4:3), clips side by side at 9:16
//  - lg: 3 equal columns — photos stacked in the first, each clip spanning
//    both rows (≈0.64 ratio, so a 9:16 clip loses only ~13 % top/bottom)
const PHOTO_SLOTS = ["lg:col-start-1 lg:row-start-1", "lg:col-start-1 lg:row-start-2"];
const VIDEO_SLOTS = ["lg:col-start-2 lg:row-start-1", "lg:col-start-3 lg:row-start-1"];

export default async function Gallery({ locale }: { locale: Locale }) {
  const gallery = await getContent<GalleryContent>(locale, "gallery");
  const photos = gallery.photos.filter((photo) => photo.home !== false).slice(0, 2);
  const videos = gallery.videos.slice(0, 2);

  if (photos.length === 0 && videos.length === 0) {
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

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <li
              key={photo.src}
              className={cn(
                "col-span-2 overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] sm:col-span-1",
                PHOTO_SLOTS[index],
              )}
            >
              <div className="aspect-[4/3]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover"
                  style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
                />
              </div>
            </li>
          ))}
          {videos.map((video, index) => (
            <li key={video.src} className={cn("min-w-0 lg:row-span-2", VIDEO_SLOTS[index])}>
              <VideoCard
                video={video}
                locale={locale}
                className="aspect-[9/16] lg:aspect-auto lg:h-full"
              />
            </li>
          ))}
        </ul>
      </RevealSection>
    </section>
  );
}
