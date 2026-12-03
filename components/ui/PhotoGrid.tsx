import Image from "next/image";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "@/lib/types";

/**
 * Even grid of work photos: every tile shares one 4:3 frame and crops with
 * object-cover, so portrait and landscape shots line up. Images are lazy
 * (next/image default) — galleries never sit above the fold.
 */
export default function PhotoGrid({
  photos,
  className,
}: {
  photos: GalleryPhoto[];
  className?: string;
}) {
  const columns =
    photos.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ul className={cn("grid grid-cols-1 gap-5", columns, className)}>
      {photos.map((photo) => (
        <li
          key={photo.src}
          className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]"
        >
          <div className="aspect-[4/3]">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={
                photos.length >= 4
                  ? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              }
              className="h-full w-full object-cover"
              style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
