"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { indexOf, type GalleryPhoto } from "@/content/gallery";

/**
 * Asanas as one long reel. Desktop: the section holds still while scrolling moves the reel sideways
 * (CSS sticky, so React's markup is never rewrapped). Phones: a normal swipeable row.
 */
export default function AsanaReel({
  photos,
  children,
  mobileHead,
}: {
  photos: GalleryPhoto[];
  /** section title as the reel's first "frame" (desktop) */
  children: React.ReactNode;
  /** the same title, shown above a swipeable row on phones */
  mobileHead: React.ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // Phones: how far the row has been swiped (0–1), shown as a thin line under it.
  const [swiped, setSwiped] = useState(0);
  const onSwipe = () => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setSwiped(max > 0 ? t.scrollLeft / max : 1);
  };

  useLayoutEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
      const size = () => {
        s.style.height = `${window.innerHeight + distance()}px`;
      };
      size();
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: s,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onRefreshInit: size,
        },
      });
      const bar = s.querySelector<HTMLElement>("[data-reel-progress]");
      if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: s, start: "top top", end: "bottom bottom", scrub: true } });
      // Photos load after layout; re-measure once they have.
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      return () => {
        window.removeEventListener("load", onLoad);
        tween.kill();
        s.style.height = "";
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="asanas" aria-labelledby="asanas-title" className="relative">
      {/* Phones: title above the row, with a swipe hint */}
      <div className="flex flex-col gap-5 px-6 pb-8 pt-12 lg:hidden">
        {mobileHead}
        <p aria-hidden className="label text-halide-dark">
          Swipe →
        </p>
      </div>
      <div className="overflow-hidden lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center">
        <div
          ref={track}
          onScroll={onSwipe}
          className="flex scroll-px-6 snap-x snap-mandatory items-end gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none] lg:gap-10 lg:overflow-visible lg:px-14 lg:pb-0 lg:will-change-transform"
        >
          {/* Desktop: the section title rides in the reel as its first "frame" */}
          <div className="hidden w-[460px] shrink-0 flex-col gap-6 self-center lg:flex">{children}</div>
          {photos.map((p, i) => (
            <figure key={p.src} className="flex shrink-0 snap-start flex-col gap-3">
              <button
                type="button"
                data-open-photo={indexOf(p)}
                aria-label={`${p.video ? "Play video" : "Open photo"}${p.caption ? `: ${p.caption}` : ""}`}
                className={`group relative block overflow-hidden bg-shadow ${i % 2 ? "lg:mb-14" : ""}`}
              >
                <span className="block h-[50svh] max-h-[480px] lg:h-[68svh] lg:max-h-[720px]" style={{ aspectRatio: `${p.w} / ${p.h}` }} />
                {p.video ? (
                  <video
                    src={p.start ? `${p.video}#t=${p.start}` : p.video}
                    poster={p.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label={p.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ objectPosition: p.position ?? "50% 50%" }}
                  />
                )}
              </button>
              {p.caption ? <figcaption className="label tracking-[0.12em] text-halide">{p.caption}</figcaption> : null}
            </figure>
          ))}
          <div aria-hidden className="w-6 shrink-0 lg:w-14" />
        </div>
        {/* Phones: swipe progress */}
        <div aria-hidden className="mx-6 mb-8 h-px bg-rule lg:hidden">
          <div className="h-px origin-left bg-baryta transition-transform duration-150" style={{ transform: `scaleX(${Math.max(0.08, swiped)})` }} />
        </div>
        <div aria-hidden className="mx-14 mt-12 hidden h-px bg-rule lg:block">
          <div data-reel-progress className="h-px origin-left bg-baryta" />
        </div>
      </div>
    </section>
  );
}
