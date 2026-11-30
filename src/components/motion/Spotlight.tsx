"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's "key light": a soft pool of light that follows the cursor
 * (or device tilt on phones) over the photograph.
 */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 54, ty = 60, x = tx, y = ty, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--x", `${x}%`);
      el.style.setProperty("--y", `${y}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = Math.min(85, Math.max(20, ((e.clientX - r.left) / r.width) * 100));
      ty = Math.min(85, Math.max(25, ((e.clientY - r.top) / r.height) * 100));
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = 54 + Math.max(-25, Math.min(25, e.gamma)) ;
      ty = 60 + Math.max(-20, Math.min(20, e.beta - 45)) * 0.8;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("deviceorientation", onTilt);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="breathe pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(circle farthest-corner at var(--x,54%) var(--y,60%), rgba(10,10,10,0) 0%, rgba(10,10,10,0) 30%, rgba(10,10,10,0.62) 66%, rgba(10,10,10,0.88) 100%)",
      }}
    />
  );
}
