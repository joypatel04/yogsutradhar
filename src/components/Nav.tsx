import Link from "next/link";
import { instagramUrl, navLinks, wa } from "@/content/site";
import InstagramIcon from "@/components/InstagramIcon";
import MobileMenu from "@/components/MobileMenu";

const linkBase =
  "font-mono text-[13px] uppercase leading-4 tracking-[0.14em] transition-colors hover:text-baryta";

export default function Nav({ active }: { active?: string }) {
  return (
    <nav aria-label="Main" className="relative z-20 flex items-center justify-between" data-reveal>
      <div className="flex items-center gap-3.5">
        <Link href="/" className="display text-[24px] leading-8 tracking-[-0.01em] text-baryta lg:text-[28px]">
          Jayraj Jadeja
        </Link>
        {/* His Instagram handle, marked with the logo so the word explains itself */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener"
          aria-label="Yogsutradhar on Instagram"
          className="label hidden items-center gap-1.5 pt-1 text-halide transition-colors hover:text-baryta sm:flex"
        >
          <InstagramIcon size={14} />
          Yogsutradhar
        </a>
      </div>
      <div className="flex items-center gap-10">
        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((l) => {
            const on = active === l.label;
            const cls = `${linkBase} ${on ? "text-baryta link-underline" : "text-halide"}`;
            return (
              <li key={l.label}>
                <Link href={l.href} aria-current={on ? "page" : undefined} className={cls}>
                  {l.label}
                </Link>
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
