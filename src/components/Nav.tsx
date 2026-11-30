import Link from "next/link";
import { navLinks, wa } from "@/content/site";
import { offeringSubNav } from "@/content/offerings";
import MobileMenu from "@/components/MobileMenu";

const linkBase =
  "font-mono text-[13px] uppercase leading-4 tracking-[0.14em] transition-colors hover:text-baryta";

export default function Nav({ active }: { active?: string }) {
  return (
    <nav aria-label="Main" className="relative z-20 flex items-center justify-between" data-reveal>
      <Link href="/" className="flex items-baseline gap-3.5">
        <span className="display text-[24px] leading-8 tracking-[-0.01em] text-baryta lg:text-[28px]">
          Jayraj Jadeja
        </span>
        <span className="label hidden text-halide sm:inline">Yogsutradhar</span>
      </Link>
      <div className="flex items-center gap-10">
        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((l) => {
            const on = active === l.label;
            const cls = `${linkBase} ${on ? "text-baryta link-underline" : "text-halide"}`;
            if (l.label !== "Offerings") {
              return (
                <li key={l.label}>
                  <Link href={l.href} aria-current={on ? "page" : undefined} className={cls}>
                    {l.label}
                  </Link>
                </li>
              );
            }
            // Offerings: hover / keyboard-focus dropdown, no JS needed.
            return (
              <li key={l.label} className="group relative">
                <Link href={l.href} aria-current={on ? "page" : undefined} aria-haspopup="true" className={cls}>
                  {l.label} <span aria-hidden className="inline-block text-[10px] transition-transform group-hover:rotate-180">▾</span>
                </Link>
                <div className="invisible absolute left-1/2 top-full z-30 -translate-x-1/2 pt-5 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="flex min-w-[220px] flex-col border border-rule bg-ink/95 py-2 backdrop-blur">
                    {offeringSubNav.map((s) => (
                      <li key={s.label}>
                        <Link
                          href={s.href}
                          className="block px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-halide transition-colors hover:bg-shadow hover:text-baryta"
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
        <a
          href={wa.general}
          target="_blank"
          rel="noopener"
          className="hidden font-mono text-[13px] uppercase leading-4 tracking-[0.14em] text-baryta lg:inline"
        >
          Book on WhatsApp ↗
        </a>
        <MobileMenu />
      </div>
    </nav>
  );
}
