import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import SubNav from "@/components/SubNav";
import Photo from "@/components/Photo";
import ContactRow from "@/components/ContactRow";
import JoiningSteps from "@/components/JoiningSteps";
import Words from "@/components/motion/Words";
import { dayNames, workshopDetails } from "@/content/schedule";
import { contact, weekendWorkshops, whatsappWith } from "@/content/site";
import Motion from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: "Weekend Yoga Workshops in Mysore",
  description:
    "Weekend yoga workshops every Saturday and Sunday at Anokhi Garden, Gokulam, Mysore: Ashtanga Transitions, Hip Opening, Inversions & Handstands and Backbending with Jayraj Jadeja.",
  alternates: { canonical: "/offerings/workshops" },
};

// Flatten the weekend into individual sessions, in order.
const sessions = weekendWorkshops.flatMap((d) => d.slots.map((s) => ({ day: d.day, ...s })));
type Session = (typeof sessions)[number];
const reserveLink = (s: Session) =>
  whatsappWith(`Hi Jayraj, I'd like to reserve a spot in the ${s.title} workshop (${dayNames[s.day]} ${s.time}).`);
const slug = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function factsFor(s: Session) {
  const d = workshopDetails[s.title];
  return [
    { k: "When", v: `Every ${dayNames[s.day]}, ${s.time}` },
    { k: "Where", v: "Anokhi Garden · Gokulam" },
    ...(d?.level ? [{ k: "Level", v: d.level }] : []),
    ...(d?.style ? [{ k: "Style", v: d.style }] : []),
  ];
}

/** One weekend workshop as a full block: photo with its day, then the details and a reserve button. */
function WorkshopBlock({ s, i }: { s: Session; i: number }) {
  const d = workshopDetails[s.title];
  const id = slug(s.title);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 px-6 pb-16 lg:px-14 lg:pb-24">
      <div className={`flex flex-col border border-rule ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <div className="relative aspect-[4/5] overflow-clip lg:aspect-auto lg:min-h-[640px] lg:w-[560px] lg:shrink-0">
          <div data-develop className="absolute inset-0">
            <Image
              src={d.photo.src}
              alt={d.photo.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              style={{ objectPosition: d.photo.position ?? "50% 50%" }}
            />
          </div>
          <span className="absolute left-4 top-4 flex items-center gap-2 bg-ink px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-baryta">
            <span aria-hidden className="size-1.5 rounded-full bg-safelight" /> EVERY {dayNames[s.day].toUpperCase()}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-10 bg-shadow p-7 lg:px-14 lg:py-16">
          <div className="flex flex-col gap-6">
            <p className="label tracking-[0.14em] text-contact" data-reveal>
              {dayNames[s.day]} · {s.time} · {s.title}
            </p>
            <h2 id={`${id}-title`} data-words className="display text-[48px] leading-[50px] tracking-[-0.03em] lg:text-[72px] lg:leading-[68px]">
              <Words text={d.heading} /> <Words text={d.headingItalic} className="italic text-halide" />
            </h2>
            <p className="max-w-[560px] text-[16px] leading-[25px] text-silver" data-reveal>
              {d.blurb}
            </p>
          </div>
          <div className="flex flex-col gap-7">
            <dl className="grid grid-cols-2 border-t border-rule" data-reveal>
              {factsFor(s).map((f) => (
                <div key={f.k} className="flex flex-col gap-1.5 border-b border-rule py-4 pr-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-halide">{f.k}</dt>
                  <dd className="text-[15px] leading-6">{f.v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={reserveLink(s)}
              target="_blank"
              rel="noopener"
              data-reveal
              className="group flex items-center justify-between bg-baryta px-5 py-5 text-ink transition-colors hover:bg-white"
            >
              <span className="display text-[26px] leading-7 tracking-normal">Reserve on WhatsApp</span>
              <span className="font-mono text-sm transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// One photo from each of three different workshops / venues.
const past = [
  { src: "/images/teachings-leading-the-room.jpg", alt: "Workshop group practising Urdhva Prasarita on a sunlit balcony", caption: "Urdhva Prasarita" },
  { src: "/images/gallery-class-seated-circle.jpg", alt: "Jayraj seated in front of a workshop group in a brick shala", caption: "" },
  { src: "/images/gallery-group-shala.jpg", alt: "Jayraj with a workshop group after practice", caption: "" },
];

export default function WorkshopsPage() {
  return (
    <>
      <header className="px-6 pt-8 lg:px-14 lg:pt-10">
        <Nav active="Offerings" />
        <SubNav active="Workshops" />
      </header>

      <main>
        <section className="flex flex-col gap-8 px-6 pb-14 pt-20 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:pb-16 lg:pt-28">
          <div className="flex flex-col gap-6">
            <p className="label text-halide" data-reveal>
              Workshops — Every Saturday &amp; Sunday
            </p>
            <h1 data-words className="display text-[72px] leading-[0.9] sm:text-[112px] lg:text-[152px] lg:leading-[136px]">
              <Words text="Go" /> <Words text="deeper." className="italic text-halide" />
            </h1>
          </div>
          <p className="max-w-[380px] text-[17px] leading-[27px] text-silver lg:shrink-0 lg:pb-3" data-reveal>
            Weekend intensives every Saturday and Sunday at Anokhi Garden, Mysore. One subject, and time
            to really explore it.
          </p>
        </section>

        {/* The weekend at a glance: jump to any workshop */}
        <nav aria-label="This weekend's workshops" className="px-6 pb-16 lg:px-14 lg:pb-20">
          <ul className="grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {sessions.map((s) => (
              <li key={s.day + s.time} className="border-b border-rule sm:odd:border-r lg:border-r lg:last:border-r-0" data-reveal>
                <a href={`#${slug(s.title)}`} className="group flex flex-col gap-1.5 py-5 pr-5 sm:px-5 sm:first:pl-0">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-halide">
                    {dayNames[s.day].toUpperCase()} · {s.time.toUpperCase()}
                  </span>
                  <span className="flex items-baseline justify-between gap-3 text-[18px] leading-7">
                    {s.title}
                    <span aria-hidden className="font-mono text-xs text-halide transition-transform group-hover:translate-y-0.5">↓</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {sessions.map((s, i) => (
          <WorkshopBlock key={s.day + s.time} s={s} i={i} />
        ))}

        <JoiningSteps label="How reserving works" lastTitle="Confirm & arrive" />

        {/* Past workshops */}
        <section aria-labelledby="past-title" className="flex flex-col gap-10 border-t border-rule px-6 pb-24 pt-16 lg:mx-14 lg:px-0 lg:pb-[120px]">
          <div className="flex items-end justify-between gap-6">
            <h2 id="past-title" data-words className="display text-[44px] leading-[48px] tracking-[-0.02em] lg:text-[50px]">
              <Words text="Past" /> <Words text="workshops" className="italic text-halide" />
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {past.map((p) => (
              <Photo
                key={p.src}
                src={p.src}
                alt={p.alt}
                caption={p.caption}
                frameClassName="aspect-[432/320]"
                captionClassName="text-baryta normal-case tracking-normal font-sans text-[15px]"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="flex flex-col px-6 pb-10 lg:px-14">
        <ContactRow className="border-t border-rule" />
        <span className="sr-only">{contact.studio}</span>
      </footer>
      {/* Last, so the animations start after this page has hydrated */}
      <Motion />
    </>
  );
}
