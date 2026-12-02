"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { GalleryPhoto } from "@/content/gallery";

/** Opens the viewer from anywhere: openPhoto(index). Elements with data-open-photo="n" open it on click. */
export const openPhoto = (index: number) => window.dispatchEvent(new CustomEvent("gallery:open", { detail: index }));

/**
 * Full-screen viewer. Each photo "develops" like a print in the tray: it starts as near-white paper
 * and the image comes up to full contrast. Arrow keys / swipe to move, Esc / swipe down to close.
 */
export default function Lightbox({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const open = index !== null;
  const photo = open ? photos[index] : null;

  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);
  const close = useCallback(() => setIndex(null), []);

  // Open from clicks on [data-open-photo] and from openPhoto().
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-open-photo]");
      if (!el) return;
      e.preventDefault();
      opener.current = el;
      setIndex(Number(el.dataset.openPhoto));
    };
    const onOpen = (e: Event) => {
      opener.current = document.activeElement as HTMLElement | null;
      setIndex((e as CustomEvent<number>).detail);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("gallery:open", onOpen);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("gallery:open", onOpen);
    };
  }, []);

  // While open: lock the page, keyboard controls, focus the close button; restore focus after.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener.current?.focus?.();
    };
  }, [open, close, step]);

  // Develop each photo as it is shown.
  useLayoutEffect(() => {
    if (!open || !printRef.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      printRef.current,
      { filter: "brightness(2.6) contrast(0.25)", scale: 0.985 },
      { filter: "brightness(1) contrast(1)", scale: 1, duration: 1.5, ease: "power2.out", clearProps: "filter,transform" },
    );
    return () => {
      tween.kill();
    };
  }, [open, index]);

  if (!photo || index === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      data-lenis-prevent
      className="fixed inset-0 z-[60] flex flex-col bg-ink"
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
        else if (dy > 90) close();
      }}
    >
      <div className="flex items-center justify-between px-6 py-5 lg:px-14">
        <span className="label text-halide">Gallery</span>
        <button ref={closeRef} type="button" onClick={close} className="label flex items-center gap-3 text-baryta">
          Close <span aria-hidden className="text-[18px] leading-none">×</span>
        </button>
      </div>

      {/* The print; clicking the dark around it closes */}
      <div className="relative flex-1 px-4 lg:px-28" onClick={(e) => e.target === e.currentTarget && close()}>
        <div ref={printRef} key={photo.color ?? photo.src} className="pointer-events-none relative h-full w-full">
          {photo.video ? (
            <video
              src={`${photo.videoColor ?? photo.video}${photo.start ? `#t=${photo.start}` : ""}`}
              poster={photo.src}
              autoPlay
              controls

              playsInline
              aria-label={photo.alt}
              className="pointer-events-auto absolute inset-0 h-full w-full object-contain"
            />
          ) : (
            <Image src={photo.color ?? photo.src} alt={photo.alt} fill priority sizes="100vw" className="object-contain" />
          )}
        </div>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => step(-1)}
          className="absolute inset-y-0 left-0 hidden w-24 items-center justify-center font-mono text-[20px] text-halide transition-colors hover:text-baryta lg:flex"
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => step(1)}
          className="absolute inset-y-0 right-0 hidden w-24 items-center justify-center font-mono text-[20px] text-halide transition-colors hover:text-baryta lg:flex"
        >
          →
        </button>
      </div>

      <div className="flex min-h-[64px] items-center justify-center px-6 py-5">
        {photo.caption ? <p className="display text-[24px] italic leading-7 tracking-normal text-silver">{photo.caption}</p> : null}
      </div>
    </div>
  );
}
