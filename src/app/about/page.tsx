import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Photo from "@/components/Photo";
import ContactRow from "@/components/ContactRow";
import Words from "@/components/motion/Words";
import { bio /* , journey, principles */ } from "@/content/about";
import { wa } from "@/content/site";
import Motion from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: "About · Ashtanga & Hatha Teacher in Mysore",
  description:
    "From the Himalayas to Mysore: Jayraj Jadeja's path through Bhakti and Karma Yoga, Hatha and Ashtanga Vinyasa, and daily practice under Acharya Vijay Kumar since 2023.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Full-screen opening: headline left, portrait filling the right half */}
      <header
        data-hero
        className="relative flex min-h-[100svh] flex-col justify-between overflow-clip px-6 py-8 lg:h-[100svh] lg:max-h-[1000px] lg:min-h-[760px] lg:px-14 lg:py-10"
      >
        <div className="absolute inset-x-0 top-0 h-[60svh] lg:inset-y-0 lg:left-1/2 lg:right-0 lg:h-auto">
          <div
            data-develop
            className="absolute inset-0 [mask-image:linear-gradient(180deg,black_55%,transparent_100%)] lg:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.3)_14%,black_42%)]"
          >
            <Image
              src="/images/about-handstand-pavilion.jpg"
              alt="Jayraj Jadeja in a handstand variation with one leg in half lotus, framed by a carved pavilion"
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[45%_80%]"
            />
          </div>
          {/* Top fade keeps the nav legible over the carved arch */}
          <div className="absolute inset-x-0 top-0 h-[180px] bg-linear-to-b from-ink/90 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[200px] bg-linear-to-b from-transparent to-ink/80" />
          <p className="label absolute bottom-10 right-6 hidden tracking-[0.12em] text-silver lg:right-14 lg:block" data-reveal data-delay="1.2">
            Adho Mukha Vrksasana, variation
          </p>
        </div>

        <Nav active="About" />

        <div className="relative z-10 mt-[44svh] flex max-w-[640px] flex-col gap-7 lg:mt-0 lg:pb-6">
          <p className="label text-halide" data-reveal data-delay="0.1">
            About
          </p>
          <h1 data-words className="display text-[60px] leading-[0.92] sm:text-[96px] lg:text-[120px] lg:leading-[108px]">
            <Words text="From the" />
            <br />
            <Words text="Himalayas" />
            <br />
            <Words text="to Mysore." className="italic text-halide" />
          </h1>
          <p className="max-w-[420px] text-[17px] leading-[27px] text-silver" data-reveal data-delay="0.9">
            Rooted in Bhakti and Karma yoga from childhood, his practice deepened in the Himalayas and
            Rishikesh, and is refined every morning in Mysore, where he teaches asana alongside
            pranayama and chanting.
          </p>
        </div>
      </header>

      <main>
        {/* Bio — editorial spread: lead line left, his own words right */}
        <section className="flex flex-col gap-12 px-6 pb-28 pt-24 lg:flex-row lg:items-start lg:gap-24 lg:px-14 lg:pb-[140px] lg:pt-[140px]">
          <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:w-[560px] lg:shrink-0">
            <p className="label text-halide" data-reveal>
              His story
            </p>
            <p className="display text-[36px] leading-[42px] tracking-[-0.015em] lg:text-[52px] lg:leading-[58px]" data-reveal>
              {bio.lead} <span className="italic text-halide">{bio.leadItalic}</span>
            </p>
          </div>
          <div className="flex max-w-[600px] flex-col gap-8 lg:pt-12">
            {bio.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="text-[17px] leading-[29px] text-contact lg:text-[18px] lg:leading-[30px]" data-reveal>
                {p}
              </p>
            ))}
            <blockquote className="border-t border-rule pt-7" data-reveal>
              <p className="display text-[24px] italic leading-[32px] tracking-normal lg:text-[28px] lg:leading-9">
                &ldquo;{bio.quote}&rdquo;
              </p>
            </blockquote>
          </div>
        </section>

        {/* HIDDEN FOR REVIEW: "The path so far" + "How he teaches" sections. Delete the comment markers to bring them back.
        
        <section aria-labelledby="journey-title" className="flex flex-col gap-14 bg-baryta px-6 py-24 text-ink lg:px-14 lg:pb-[140px] lg:pt-[120px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5">
              <p className="label text-halide-dark" data-reveal>
                The path so far
              </p>
              <h2 id="journey-title" data-words className="display text-[52px] leading-[0.95] sm:text-[72px] lg:text-[96px] lg:leading-[88px]">
                <Words text="Five places," /> <Words text="one practice." className="italic text-halide" />
              </h2>
            </div>
            <p className="label max-w-[320px] leading-[18px] tracking-[0.14em] text-halide-dark lg:text-right" data-reveal>
              Trained in Rishikesh &amp; Mysore · Ashtanga Vinyasa · Hatha
            </p>
          </div>
          <ol className="grid grid-cols-1 border-t border-ink sm:grid-cols-2 lg:grid-cols-5">
            {journey.map((s, i) => (
              <li key={s.place} className="flex flex-col gap-4 pr-8 pt-7" data-reveal data-delay={String(i * 0.08)}>
                <span className={`flex items-center gap-2 font-mono text-xs tracking-[0.14em] ${s.now ? "text-safelight" : "text-halide-dark"}`}>
                  {s.now ? <span aria-hidden className="size-[7px] rounded-full bg-safelight" /> : null}
                  {s.num} — {s.era.toUpperCase()}
                </span>
                <span className="display text-[44px] leading-[44px] tracking-[-0.02em]">
                  {s.place}
                  {s.placeItalic ? <span className="italic text-halide"> {s.placeItalic}</span> : null}
                </span>
                <span className="text-[15px] leading-[23px] text-[#3a3a3a]">{s.text}</span>
              </li>
            ))}
          </ol>
        </section>

        
        <section aria-labelledby="approach-title" className="flex flex-col gap-12 px-6 pb-24 pt-28 lg:flex-row lg:items-start lg:gap-24 lg:px-14 lg:pb-[120px] lg:pt-[140px]">
          <div className="flex flex-col gap-6 lg:w-[600px] lg:shrink-0">
            <p className="label text-halide" data-reveal>
              How he teaches
            </p>
            <h2 id="approach-title" data-words className="display text-[52px] leading-[0.95] sm:text-[72px] lg:text-[96px] lg:leading-[88px]">
              <Words text="From the heart," /> <Words text="not the ego." className="italic text-halide" />
            </h2>
            <p className="max-w-[460px] text-[17px] leading-[27px] text-silver" data-reveal>
              An approach rooted in mindfulness, humility, and harmony between body and mind.
            </p>
          </div>
          <ol className="flex flex-1 flex-col lg:pt-10">
            {principles.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                data-delay={String(i * 0.08)}
                className={`flex gap-7 border-t border-rule py-7 ${i === principles.length - 1 ? "border-b" : ""}`}
              >
                <span className="display w-12 shrink-0 text-[32px] leading-[34px] tracking-normal text-halide">{p.num}</span>
                <span className="flex flex-col gap-2">
                  <span className="text-[20px] leading-[28px] lg:text-[22px] lg:leading-[30px]">{p.title}</span>
                  <span className="text-[15px] leading-[23px] text-halide">{p.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        */}

        {/* Plates strip */}
        <section className="grid gap-4 px-6 pb-24 lg:grid-cols-[2fr_1fr] lg:px-14 lg:pb-[140px]">
          <Photo
            src="/images/teachings-leading-the-room.jpg"
            alt="Jayraj leading a class in Urdhva Prasarita on a sunlit balcony"
            caption="Leading the room"
            frameClassName="aspect-[3/2] lg:aspect-auto lg:h-[460px]"
            position="50% 40%"
            sizes="(min-width: 1024px) 880px, 100vw"
          />
          <Photo
            src="/images/teachings-hands-on-assist.jpg"
            alt="Jayraj giving a hands-on assist in a backbend"
            caption="Hands-on assist"
            frameClassName="aspect-[3/2] lg:aspect-auto lg:h-[460px]"
            sizes="(min-width: 1024px) 440px, 100vw"
          />
        </section>
      </main>

      {/* CTA + footer */}
      <footer id="contact" className="flex flex-col px-6 pb-10 lg:px-14">
        <div className="flex flex-col gap-10 pb-24 pt-10 lg:flex-row lg:items-end lg:justify-between lg:pb-[120px]">
          <div className="flex flex-col gap-5">
            <p className="label text-halide" data-reveal>
              Practise with Jayraj
            </p>
            <h2 data-words className="display text-[52px] leading-[0.95] sm:text-[72px] lg:text-[96px] lg:leading-[88px]">
              <Words text="Come to the mat," /> <Words text="as you are." className="italic text-halide" />
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:shrink-0" data-reveal>
            <Link href="/offerings" className="group flex items-center gap-10 bg-baryta px-6 py-[18px] text-ink transition-colors hover:bg-white">
              <span className="display text-[24px] leading-7 tracking-normal">See offerings</span>
              <span className="font-mono text-xs transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href={wa.afterStory}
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
      {/* Last, so the animations start after this page has hydrated */}
      <Motion />
    </>
  );
}
