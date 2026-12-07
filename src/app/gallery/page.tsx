import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import ContactRow from "@/components/ContactRow";
import Words from "@/components/motion/Words";
import AsanaReel from "@/components/gallery/AsanaReel";
import RollGrid from "@/components/gallery/RollGrid";
import Lightbox from "@/components/gallery/Lightbox";
import { gallery, photosIn, rolls, type Roll } from "@/content/gallery";
import { wa } from "@/content/site";
import Motion from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: "Gallery · Ashtanga & Hatha Yoga in Mysore",
  description:
    "Photographs of Jayraj Jadeja's practice and teaching in Gokulam, Mysore: asanas, classes at Anokhi Garden and workshops.",
  alternates: { canonical: "/gallery" },
};

function RollHead({ id, headingId = `${id}-title` }: { id: Roll; headingId?: string }) {
  const r = rolls.find((x) => x.id === id)!;
  return (
    <>
      <p className="label text-halide" data-reveal>
        {r.num} {r.note}
      </p>
      <h2 id={headingId} data-words className="display text-[52px] leading-[0.95] sm:text-[72px] lg:text-[96px] lg:leading-[88px]">
        <Words text={r.title} />
      </h2>
    </>
  );
}

export default function GalleryPage() {
  return (
    <>
      <header data-hero className="flex flex-col gap-16 px-6 pt-8 lg:gap-20 lg:px-14 lg:pt-10">
        <Nav active="Gallery" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <p className="label text-halide" data-reveal data-delay="0.1">
              Gallery
            </p>
            <h1 data-words className="display text-[72px] leading-[0.9] sm:text-[112px] lg:text-[152px] lg:leading-[136px]">
              <Words text="On the" /> <Words text="mat." className="italic text-halide" />
            </h1>
          </div>
          <p className="max-w-[380px] text-[17px] leading-[27px] text-silver lg:shrink-0 lg:pb-3" data-reveal data-delay="0.6">
            Asanas, classes at Anokhi Garden and workshops in Gokulam, Mysore.
          </p>
        </div>
      </header>

      <main>
        <AsanaReel photos={photosIn("asanas")} mobileHead={<RollHead id="asanas" headingId="asanas-title-mobile" />}>
          <RollHead id="asanas" />
        </AsanaReel>

        <section id="classes" aria-labelledby="classes-title" className="flex flex-col gap-14 border-t border-rule px-6 pb-24 pt-8 lg:gap-20 lg:px-14 lg:py-[140px]">
          <div className="flex flex-col gap-6">
            <RollHead id="classes" />
          </div>
          <RollGrid photos={photosIn("classes")} />
        </section>
      </main>

      <footer id="contact" className="flex flex-col px-6 pb-10 lg:px-14">
        <div className="flex flex-col gap-10 pb-24 pt-24 lg:flex-row lg:items-end lg:justify-between lg:pb-[120px] lg:pt-[140px]">
          <div className="flex flex-col gap-5">
            <p className="label text-halide" data-reveal>
              Practise with Jayraj
            </p>
            <h2 data-words className="display text-[52px] leading-[0.95] sm:text-[72px] lg:text-[96px] lg:leading-[88px]">
              <Words text="Come to the mat," /> <Words text="as you are." className="italic text-halide" />
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:shrink-0" data-reveal>
            <Link href="/classes" className="group flex items-center gap-10 bg-baryta px-6 py-[18px] text-ink transition-colors hover:bg-white">
              <span className="display text-[24px] leading-7 tracking-normal">See the schedule</span>
              <span className="font-mono text-xs transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={wa.general}
              target="_blank"
              rel="noopener"
              className="flex items-center border border-baryta px-6 py-[18px] font-mono text-[13px] uppercase tracking-[0.12em] transition-colors hover:bg-baryta hover:text-ink"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
        <ContactRow className="border-t border-rule" />
      </footer>

      <Lightbox photos={gallery} />
      {/* Last, so the animations start after this page has hydrated */}
      <Motion />
    </>
  );
}
