"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Darkroom motion system.
 *  [data-reveal]        fades/rises in when scrolled into view
 *  [data-words]         children [data-word] rise word-by-word
 *  [data-develop]       photo "develops" out of black like a print in the tray
 *  [data-doorway]       closing image brightens as the visitor arrives
 *  [data-parallax="n"]  gentle vertical drift (n = px)
 * Everything is skipped when the visitor prefers reduced motion.
 */
export default function Motion() {
  // Re-initialise on every route change so each page's elements get their motion.
  const pathname = usePathname();
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.remove("motion-pending");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Anchor links scroll smoothly through Lenis.
    const onClick = (e: MouseEvent) => {
      // Handles "#id" and same-page "/path#id" links (e.g. /offerings#private while on /offerings).
      const a = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const id = url.hash;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      // Skip most of the section's top padding so its label lands ~64px from the top of the screen.
      const padTop = parseFloat(getComputedStyle(el).paddingTop) || 0;
      lenis.scrollTo(el as HTMLElement, { offset: Math.max(0, padTop - 64) });
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      // Hero: words rise on load.
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((block) => {
        const words = block.querySelectorAll("[data-word]");
        const inHero = block.closest("[data-hero]");
        gsap.fromTo(words, { yPercent: 110, autoAlpha: 1 }, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.08,
          delay: inHero ? 0.25 : 0,
          scrollTrigger: inHero ? undefined : { trigger: block, start: "top 85%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 28, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          // Drop the transform afterwards so fixed children (e.g. the mobile menu) aren't trapped.
          clearProps: "transform",
          ease: "power3.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: el.closest("[data-hero]")
            ? undefined
            : { trigger: el, start: "top bottom-=24" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-develop]").forEach((el) => {
        const inHero = el.closest("[data-hero]");
        gsap.fromTo(
          el,
          { filter: "brightness(0) blur(8px)", scale: 1.06, autoAlpha: 1 },
          {
            autoAlpha: 1,
            filter: "brightness(1) blur(0px)",
            scale: 1,
            duration: inHero ? 2.4 : 1.8,
            ease: "power2.out",
            delay: inHero ? 0.1 : 0,
            scrollTrigger: inHero ? undefined : { trigger: el, start: "top 80%" },
            clearProps: "filter",
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 40);
        gsap.fromTo(
          el,
          { y: -amount },
          {
            y: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-doorway]").forEach((el) => {
        gsap.fromTo(
          el,
          { filter: "brightness(0.25)" },
          {
            filter: "brightness(1)",
            ease: "none",
            // Fully lit by the time the page bottom is reached, on any screen height.
            scrollTrigger: { trigger: el.closest("footer") ?? el.parentElement, start: "top 90%", end: "bottom bottom", scrub: true },
          },
        );
      });
    });

    root.classList.remove("motion-pending");
    (window as unknown as { __motionReady?: boolean }).__motionReady = true;

    return () => {
      document.removeEventListener("click", onClick);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
