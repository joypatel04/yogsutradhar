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

export const metadata: Metadata = {
  title: "Weekend Yoga Workshops in Mysore",
  description:
    "Weekend yoga workshops every Saturday and Sunday at Anokhi Garden, Gokulam, Mysore: Ashtanga Transitions, Hip Opening, Inversions & Handstands and Backbending with Jayraj Jadeja.",
  alternates: { canonical: "/offerings/workshops" },
};

// Flatten the weekend into individual sessions, in order.
const sessions = weekendWorkshops.flatMap((d) => d.slots.map((s) => ({ day: d.day, ...s })));
const [featured, ...rest] = sessions;
const reserveLink = (s: (typeof sessions)[number]) =>
  whatsappWith(`Hi Jayraj, I'd like to reserve a spot in the ${s.title} workshop (${dayNames[s.day]} ${s.time}).`);

const facts = [
  { k: "When", v: `Every ${dayNames[featured.day]}, ${featured.time}` },
  { k: "Level", v: "Some Ashtanga experience helps" },
  { k: "Where", v: "Anokhi Garden · Gokulam" },
  { k: "Style", v: "Ashtanga Vinyasa" },
];

const past = [
  { src: "/images/workshops-hip-openers.jpg", alt: "Jayraj guiding a student in a deep hip opener during a workshop", caption: "Hip openers, in the room" },
  { src: "/images/teachings-demonstrating.jpg", alt: "Jayraj demonstrating a backbend to a workshop group", caption: "Backbend demonstration" },
  { src: "/images/teachings-leading-the-room.jpg", alt: "Workshop group practising Navasana on a sunlit balcony", caption: "Navasana, balcony light" },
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
              Workshops — {String(sessions.length).padStart(2, "0")} every weekend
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

        {/* Featured workshop */}
        <section aria-labelledby="featured-title" className="px-6 pb-24 lg:px-14 lg:pb-[120px]">
          <div className="flex flex-col border border-rule lg:flex-row">
            <div className="relative aspect-[4/5] overflow-clip lg:aspect-auto lg:w-[620px] lg:shrink-0">
              <div data-develop className="absolute inset-0">
                <Image
                  src="/images/workshops-ashtanga-transitions.jpg"
                  alt="Jayraj in a standing backbend, a transition from the Ashtanga series"
                  fill
                  sizes="(min-width: 1024px) 620px, 100vw"
                  className="object-cover object-[50%_45%]"
                />
              </div>
              <span className="absolute left-4 top-4 flex items-center gap-2 bg-ink px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-baryta">
                <span aria-hidden className="size-1.5 rounded-full bg-safelight" /> EVERY SATURDAY
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-10 bg-shadow p-7 lg:px-14 lg:py-16">
              <div className="flex flex-col gap-6">
                <p className="label tracking-[0.14em] text-contact" data-reveal>
                  {dayNames[featured.day]} · {featured.time}
                </p>
                <h2 id="featured-title" data-words className="display text-[48px] leading-[50px] tracking-[-0.03em] lg:text-[72px] lg:leading-[68px]">
                  <Words text="Ashtanga," /> <Words text="between the poses." className="italic text-halide" />
                </h2>
                <p className="max-w-[560px] text-[16px] leading-[25px] text-silver" data-reveal>
                  {workshopDetails[featured.title]?.blurb}
                </p>
              </div>
              <div className="flex flex-col gap-7">
                <dl className="grid grid-cols-2 border-t border-rule" data-reveal>
                  {facts.map((f) => (
                    <div key={f.k} className="flex flex-col gap-1.5 border-b border-rule py-4 pr-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-halide">{f.k}</dt>
                      <dd className="text-[15px] leading-6">{f.v}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={reserveLink(featured)}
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

        {/* Also every weekend */}
        <section aria-labelledby="also-title" className="flex flex-col px-6 pb-24 lg:px-14 lg:pb-[120px]">
          <h2 id="also-title" data-words className="display pb-8 text-[48px] leading-[52px] tracking-[-0.02em] lg:text-[64px] lg:leading-[64px]">
            <Words text="Also" /> <Words text="every weekend" className="italic text-halide" />
          </h2>
          <ul>
            {rest.map((s, i) => (
              <li
                key={s.day + s.time}
                data-reveal
                className={`flex flex-col gap-4 border-t border-rule py-8 sm:flex-row sm:items-center sm:gap-6 ${i === rest.length - 1 ? "border-b" : ""}`}
              >
                <div className="flex shrink-0 flex-col gap-1 sm:w-[180px]">
                  <span className="display text-[36px] leading-[38px] tracking-normal">{dayNames[s.day]}</span>
                  <span className="font-mono text-xs tracking-[0.12em] text-halide">{s.time.toUpperCase()}</span>
                </div>
                <div className="flex flex-1 flex-col gap-1.5">
                  <span className="text-[22px] leading-[30px]">{s.title}</span>
                  <span className="text-[15px] leading-[22px] text-halide">{workshopDetails[s.title]?.blurb}</span>
                </div>
                <span className="hidden w-[130px] shrink-0 font-mono text-[13px] leading-[18px] tracking-[0.06em] text-contact md:block">
                  WORKSHOP
                  <br />
                  MYSORE
                </span>
                <a
                  href={reserveLink(s)}
                  target="_blank"
                  rel="noopener"
                  className="font-mono text-[13px] tracking-[0.12em] text-baryta transition-transform hover:translate-x-1 sm:w-[130px] sm:shrink-0 sm:text-right"
                >
                  RESERVE →
                </a>
              </li>
            ))}
          </ul>
        </section>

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
    </>
  );
}
