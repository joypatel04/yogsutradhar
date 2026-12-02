"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The practice video in the hero. The still underneath is the clip's first frame (Jayraj smiling at
 * the camera); about a second after the visitor lands the clip plays on from that frame, then loops.
 *
 * Phones get a lighter 540p file. The clip is forced muted before play(): browsers (iOS especially)
 * only autoplay a video that has a sound track if it is muted at that moment. If autoplay is still
 * refused (Low Power Mode, data saver), the still stays and the sound button can start it.
 * Skipped for visitors who prefer reduced motion (they keep the still photo).
 */
export default function HeroVideo({
  id,
  src,
  mobileSrc,
  delay = 1000,
}: {
  id?: string;
  src: string;
  /** lighter file for screens up to 767px wide */
  mobileSrc?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    const t = setTimeout(() => {
      v.play().catch(() => {
        /* autoplay refused: the still stays; the sound button can start it */
      });
    }, delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <video
      ref={ref}
      id={id}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      onPlaying={() => setOn(true)}
      className={`absolute inset-0 h-full w-full object-cover object-[50%_45%] transition-opacity duration-[1200ms] ease-out ${on ? "opacity-100" : "opacity-0"}`}
    >
      {mobileSrc ? <source src={mobileSrc} type="video/mp4" media="(max-width: 767px)" /> : null}
      <source src={src} type="video/mp4" />
    </video>
  );
}
