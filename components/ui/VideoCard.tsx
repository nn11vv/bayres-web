"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";
import type { GalleryVideo, Locale } from "@/lib/types";

const CONTROL_LABEL: Record<Locale, { play: string; pause: string }> = {
  es: { play: "Reproducir vídeo", pause: "Pausar vídeo" },
  en: { play: "Play video", pause: "Pause video" },
};

/**
 * Muted looping work clip. No autoplay attribute and preload="none": the
 * file only starts downloading once the clip is ≥50 % in view, and it
 * pauses again when it scrolls out. Under prefers-reduced-motion it never
 * starts on its own — poster + play button only. If the browser refuses
 * play() (e.g. iOS Low Power Mode), the poster stays and the play button
 * is offered instead. The pause/play button satisfies WCAG 2.2.2 (moving
 * content longer than 5 s must be pausable). The frame fills its parent:
 * give the wrapper an aspect ratio or a height via className.
 */
export default function VideoCard({
  video,
  locale,
  className,
}: {
  video: GalleryVideo;
  locale: Locale;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Once the visitor pauses by hand we stop resuming on scroll.
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const { ref: inViewRef, inView } = useInView({ threshold: 0.5 });
  const labels = CONTROL_LABEL[locale];

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (inView && !reducedMotion && !userPaused) {
      el.play().catch(() => {
        // Autoplay blocked: poster stays visible, play button is shown.
      });
    } else if (!inView) {
      el.pause();
    }
  }, [inView, reducedMotion, userPaused]);

  function toggle() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      setUserPaused(false);
      el.play().catch(() => {});
    } else {
      setUserPaused(true);
      el.pause();
    }
  }

  return (
    <div
      ref={inViewRef}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]",
        className,
      )}
    >
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={video.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labels.pause : labels.play}
        className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/85 backdrop-blur-sm transition-colors duration-200 hover:bg-black/65 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-bright"
      >
        {playing ? (
          <Pause aria-hidden className="h-4 w-4" />
        ) : (
          <Play aria-hidden className="h-4 w-4 translate-x-px" />
        )}
      </button>
    </div>
  );
}
