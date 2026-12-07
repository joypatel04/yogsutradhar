import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import ContactRow from "@/components/ContactRow";
import Words from "@/components/motion/Words";
import Motion from "@/components/motion/Motion";
import { DayRow, ColumnHead } from "@/components/sections/WeeklySchedule";
import { dayNames, workshopDetails } from "@/content/schedule";
import { weekdayClasses, weekendWorkshops, wa } from "@/content/site";

/**
 * Everything he offers on one page: the weekly schedule, weekend workshops, private sessions and
 * retreats. Replaces the old /offerings pages (those addresses redirect here, see next.config.ts).
 */
export const metadata: Metadata = {
  title: "Yoga Classes, Workshops & Private Sessions in Mysore",
  description:
    "Weekly Hatha and Ashtanga Vinyasa yoga classes, weekend workshops and private 1:1 sessions with Jayraj Jadeja at Anokhi Garden, Gokulam, Mysore.",
  alternates: { canonical: "/classes" },
};

// The weekend as individual workshops, in order.
const workshops = weekendWorkshops.flatMap((d) => d.slots.map((s) => ({ day: d.day, ...s })));

const personal = [
  {
    id: "private",
    title: "Private",
    titleItalic: "1:1",
    text: "Sessions built around your body and your goals: starting out, deepening an Ashtanga practice, or working towards one posture.",
    meta: ["By appointment", "Daily · 9 AM — 5 PM", "In Mysore"],
    cta: "Book a time",
    href: wa.privateSession,
  },
  {
    id: "retreats",
    title: "Retreats &",
    titleItalic: "guest workshops",
    text: "Multi-day retreats and travelling workshops across India and abroad, for studios and communities that want to invite Jayraj to teach.",
    meta: ["India & abroad", "Multi-day", "On invitation"],
    cta: "Host Jayraj",
    href: wa.retreat,
  },
];

const h2 = "display text-[44px] leading-[48px] tracking-[-0.02em] lg:text-[56px] lg:leading-[56px]";

export default function ClassesPage() {
  return (
    <>
      <header className="px-6 pt-8 lg:px-14 lg:pt-10">
        <Nav active="Classes" />
      </header>

      <main>
        {/* 1. This week */}
        <section id="week" aria-labelledby="week-title" className="flex scroll-mt-10 flex-col gap-10 px-6 pb-24 pt-10 lg:px-14 lg:pb-[120px] lg:pt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            {/* The page title: the schedule is the first thing on the page */}
            <h1 id="week-title" data-words className={h2}>
              <Words text="Weekly" /> <Words text="schedule." className="italic text-halide" />
            </h1>
            <span className="label tracking-[0.12em] text-halide" data-reveal>
              All times IST · Schedule subject to change
            </span>
          </div>
          {/* Same two-column list the homepage used: weekdays beside the weekend */}
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
            <div className="flex flex-col lg:flex-[1.35] lg:pt-7">
              <ColumnHead title="Weekday classes" meta="Mon — Fri · 90 min" />
              {weekdayClasses.map((d) => (
                <DayRow key={d.day} d={d} dayWidth="w-[72px] lg:w-[110px]" />
              ))}
            </div>
            <div className="flex flex-col bg-shadow px-6 pb-3 pt-7 lg:flex-1 lg:px-8">
              <ColumnHead title="Weekend workshops" meta="Sat — Sun" />
              {weekendWorkshops.map((d, i) => (
                <DayRow key={d.day} d={d} dayWidth="w-[72px] lg:w-20" last={i === weekendWorkshops.length - 1} />
              ))}
              <p className="border-t border-rule pb-4 pt-5 text-[15px] leading-[23px] text-halide">
                One subject per session, explored in depth. Come for one, or build your weekend.
              </p>
            </div>
          </div>
          <a
            href={wa.saveMat}
            target="_blank"
            rel="noopener"
            data-reveal
            className="w-fit bg-baryta px-[26px] py-[18px] font-mono text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white"
          >
            Book a class on WhatsApp ↗
          </a>
        </section>

        {/* 2. Weekend workshops, one compact card each */}
        <section id="workshops" aria-labelledby="workshops-title" className="flex scroll-mt-10 flex-col gap-10 px-6 pb-24 lg:px-14 lg:pb-[120px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="workshops-title" data-words className={h2}>
              <Words text="Weekend" /> <Words text="workshops." className="italic text-halide" />
            </h2>
            <span className="label tracking-[0.12em] text-halide" data-reveal>
              Every Saturday &amp; Sunday · One subject each
            </span>
          </div>
          <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {workshops.map((w, i) => {
              const d = workshopDetails[w.title];
              return (
                <li key={w.day + w.time} className="flex flex-col gap-4" data-reveal data-delay={String(i * 0.06)}>
                  <div className="relative aspect-[4/3] overflow-clip">
                    <div data-develop className="absolute inset-0">
                      <Image
                        src={d.photo.src}
                        alt={d.photo.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: d.photo.position ?? "50% 50%" }}
                      />
                    </div>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-halide">
                    {dayNames[w.day]} · {w.time}
                  </span>
                  <span className="display text-[30px] leading-[34px] tracking-normal">{w.title}</span>
                  <span className="text-[15px] leading-[23px] text-halide">{d.blurb}</span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3 + 4. Private sessions and retreats, side by side */}
        <section aria-label="Private sessions and retreats" className="grid gap-4 px-6 pb-12 lg:grid-cols-2 lg:px-14">
          {personal.map((p) => (
            <div key={p.id} id={p.id} className="flex scroll-mt-10 flex-col gap-6 border border-rule bg-shadow p-7 lg:p-12" data-reveal>
              <h2 className={h2}>
                {p.title} <span className="italic text-halide">{p.titleItalic}</span>
              </h2>
              <p className="max-w-[480px] text-[16px] leading-[26px] text-silver">{p.text}</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {p.meta.map((m) => (
                  <li key={m} className="font-mono text-xs uppercase tracking-[0.12em] text-halide">
                    {m}
                  </li>
                ))}
              </ul>
              <a
                href={p.href}
                target="_blank"
                rel="noopener"
                className="mt-auto w-fit border border-baryta px-6 py-[18px] font-mono text-[13px] uppercase tracking-[0.12em] transition-colors hover:bg-baryta hover:text-ink"
              >
                {p.cta} ↗
              </a>
            </div>
          ))}
        </section>

        {/* Taught within his classes and private sessions; no dedicated class yet */}
        <p className="px-6 pb-24 text-[16px] leading-[26px] text-silver lg:px-14 lg:pb-[120px]" data-reveal>
          <span className="label mr-3 text-halide">Also taught</span>
          Pranayama &amp; Chanting, within his classes and private sessions.{" "}
          <a href={wa.pranayama} target="_blank" rel="noopener" className="link-underline text-baryta">
            Ask Jayraj ↗
          </a>
        </p>
      </main>

      <footer id="contact" className="flex flex-col px-6 pb-10 lg:px-14">
        <ContactRow className="border-t border-rule" />
      </footer>
      {/* Last, so the animations start after this page has hydrated */}
      <Motion />
    </>
  );
}
