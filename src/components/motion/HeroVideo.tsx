"use client";

import { useEffect, useRef, useState } from "react";

/**
 * TEST: the practice video in the hero. The still underneath is the frame at `start` (Jayraj smiling
 * at the camera); about a second after the visitor lands the clip plays on from that exact moment,
 * then loops the whole video.
 * Skipped for visitors who prefer reduced motion (they keep the still photo).
 */
export default function HeroVideo({ id, src, start = 0, delay = 1000 }: { id?: string; src: string; start?: number; delay?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Cue the clip to the still's frame as soon as its length is known.
    const cue = () => {
      if (v.currentTime < start) v.currentTime = start;
    };
    if (v.readyState >= 1) cue();
    else v.addEventListener("loadedmetadata", cue, { once: true });
    const t = setTimeout(() => {
      cue();
      v.play().catch(() => {
        /* autoplay blocked (e.g. low-power mode): the photo simply stays */
      });
    }, delay);
    return () => {
      clearTimeout(t);
      v.removeEventListener("loadedmetadata", cue);
    };
  }, [delay, start]);

  return (
    <video
      ref={ref}
      id={id}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      onPlaying={() => setOn(true)}
      className={`absolute inset-0 h-full w-full object-cover object-[50%_45%] transition-opacity duration-[1200ms] ease-out ${on ? "opacity-100" : "opacity-0"}`}
    />
  );
}
