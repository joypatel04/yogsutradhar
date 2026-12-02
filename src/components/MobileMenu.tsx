"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, wa } from "@/content/site";
import { offeringSubNav } from "@/content/offerings";

/** Full-screen menu for phones and tablets (the desktop nav is hidden below lg). */
export default function MobileMenu() {
  const pathname = usePathname();
  // The menu is "open for a path"; navigating elsewhere closes it automatically.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean | ((prev: boolean) => boolean)) =>
    setOpenOn((prev) => {
      const next = typeof v === "function" ? v(prev === pathname) : v;
      return next ? pathname : null;
    });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-50 -mr-2 flex h-11 w-11 items-center justify-center text-baryta"
      >
        {/* Two fine lines (the lower one shorter) that cross into an X when open */}
        <span aria-hidden className="relative block h-[10px] w-[26px]">
          <span
            className={`absolute right-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-300 ease-out ${
              open ? "translate-y-[4.25px] rotate-45" : ""
            }`}
          />
          <span
            className={`absolute bottom-0 right-0 h-[1.5px] bg-current transition-all duration-300 ease-out ${
              open ? "w-full -translate-y-[4.25px] -rotate-45" : "w-[18px]"
            }`}
          />
        </span>
      </button>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 transition-opacity duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-2">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="display text-[52px] leading-[60px] tracking-[-0.02em]">
                  {l.label}
                </Link>
                {l.label === "Offerings" ? (
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 pb-3 pt-1">
                    {offeringSubNav.slice(1).map((s) => (
                      <li key={s.label}>
                        <Link href={s.href} className="label tracking-[0.14em] text-halide">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={wa.general}
          target="_blank"
          rel="noopener"
          className="flex items-center justify-between bg-baryta px-5 py-4 text-ink"
        >
          <span className="display text-[24px] leading-7 tracking-normal">Message Jayraj</span>
          <span className="font-mono text-sm">↗</span>
        </a>
      </div>
    </div>
  );
}
