import Link from "next/link";
import { offeringSubNav } from "@/content/offerings";

/** Tab strip shared by the Offerings hub and its sub-pages. */
export default function SubNav({ active }: { active: string }) {
  return (
    <nav aria-label="Offerings" className="relative z-10 mt-7 overflow-x-auto" data-reveal>
      <ul className="flex w-max items-center gap-1 border border-rule p-1">
        {offeringSubNav.map((t) => {
          const on = t.label === active;
          return (
            <li key={t.label}>
              <Link
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`block px-3.5 py-2 font-mono text-xs uppercase leading-4 tracking-[0.14em] transition-colors ${
                  on ? "bg-baryta text-ink" : "text-halide hover:text-baryta"
                }`}
              >
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
