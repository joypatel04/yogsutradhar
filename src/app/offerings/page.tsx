import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import SubNav from "@/components/SubNav";
import Photo from "@/components/Photo";
import ContactRow from "@/components/ContactRow";
import Words from "@/components/motion/Words";
import JoiningSteps from "@/components/JoiningSteps";
import { offerGroups, type Offer } from "@/content/offerings";
import { wa } from "@/content/site";

export const metadata: Metadata = {
  title: "Offerings · Yoga Classes, Workshops & Private Sessions in Mysore",
  description:
    "Hatha and Ashtanga group classes at Anokhi Garden, Gokulam, Mysore; weekend workshops; Art of Arm Balancing; private one-to-one sessions; retreats and guest workshops with Jayraj Jadeja.",
  alternates: { canonical: "/offerings" },
};

function OfferRow({ o }: { o: Offer }) {
  const linkCls = "label shrink-0 tracking-[0.12em] text-baryta transition-transform hover:translate-x-1";
  return (
    <article id={o.id} className="flex scroll-mt-24 flex-col gap-4 border-t border-rule py-8" data-reveal>
      <div className="flex items-baseline justify-between gap-6">
        <div className="flex items-baseline gap-5">
          <span className="w-7 shrink-0 font-mono text-xs tracking-[0.12em] text-halide">{o.num}</span>
          <h3 className="text-[22px] leading-8 lg:text-[26px]">{o.title}</h3>
        </div>
        {o.cta.external ? (
          <a href={o.cta.href} target="_blank" rel="noopener" className={`hidden sm:block ${linkCls}`}>
            {o.cta.label}
          </a>
        ) : (
          <Link href={o.cta.href} className={`hidden sm:block ${linkCls}`}>
            {o.cta.label}
          </Link>
        )}
      </div>
      <p className="max-w-[640px] pl-12 text-[16px] leading-[25px] text-halide">{o.text}</p>
      <ul className="flex flex-wrap gap-x-8 gap-y-2 pl-12">
        {o.meta.map((m) => (
          <li key={m} className="label tracking-[0.12em] text-contact">
            {m}
          </li>
        ))}
      </ul>
      {o.cta.external ? (
        <a href={o.cta.href} target="_blank" rel="noopener" className={`pl-12 sm:hidden ${linkCls}`}>
          {o.cta.label}
        </a>
      ) : (
        <Link href={o.cta.href} className={`pl-12 sm:hidden ${linkCls}`}>
          {o.cta.label}
        </Link>
      )}
    </article>
  );
}

export default function OfferingsPage() {
  const groups = offerGroups();
  return (
    <>
      <header className="px-6 pt-8 lg:px-14 lg:pt-10">
        <Nav active="Offerings" />
        <SubNav active="Overview" />
      </header>

      <main>
        <section className="flex flex-col gap-8 px-6 pb-16 pt-20 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:pb-20 lg:pt-28">
          <div className="flex flex-col gap-6">
            <p className="label text-halide" data-reveal>
              Offerings — 05 ways in
            </p>
            <h1 data-words className="display text-[64px] leading-[0.9] sm:text-[104px] lg:text-[152px] lg:leading-[136px]">
              <Words text="Ways to" /> <Words text="practise." className="italic text-halide" />
            </h1>
          </div>
          <p className="max-w-[380px] text-[17px] leading-[27px] text-silver lg:shrink-0 lg:pb-3" data-reveal>
            In the room in Mysore, or one-to-one. Hatha and Ashtanga, every level welcome.
          </p>
        </section>

        {groups.map((g, gi) => (
          <section
            key={g.tag}
            aria-label={`${g.title} ${g.titleItalic}`}
            className={`flex flex-col gap-12 px-6 pb-24 lg:items-start lg:gap-16 lg:px-14 lg:pb-[120px] ${
              gi % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
            }`}
          >
            <Photo
              src={g.photo.src}
              alt={g.photo.alt}
              caption={g.photo.caption}
              className="lg:w-[440px] lg:shrink-0"
              frameClassName={gi === 0 ? "aspect-[440/600]" : "aspect-[440/520]"}
              position={g.photo.position}
              sizes="(min-width: 1024px) 440px, 100vw"
            />
            <div className="flex flex-1 flex-col">
              <div className="flex items-baseline justify-between gap-6 pb-7">
                <h2 data-words className="display text-[44px] leading-[48px] tracking-[-0.02em] lg:text-[56px] lg:leading-[56px]">
                  <Words text={g.title} /> <Words text={g.titleItalic} className="italic text-halide" />
                </h2>
                <span className="label hidden shrink-0 text-halide sm:block">{g.tag}</span>
              </div>
              {g.offers.map((o) => (
                <OfferRow key={o.num} o={o} />
              ))}
            </div>
          </section>
        ))}

        <JoiningSteps />
      </main>

      <footer id="contact" className="flex flex-col px-6 pb-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-rule py-10" data-reveal>
          <p className="display text-[32px] leading-9 tracking-[-0.01em] lg:text-[40px] lg:leading-[44px]">
            Not sure where to start? <span className="italic text-halide">Ask Jayraj.</span>
          </p>
          <a
            href={wa.notSure}
            target="_blank"
            rel="noopener"
            className="bg-baryta px-[26px] py-[18px] font-mono text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white"
          >
            Message on WhatsApp ↗
          </a>
        </div>
        <ContactRow className="border-t border-rule" />
      </footer>
    </>
  );
}
