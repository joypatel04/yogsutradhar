import type { Metadata } from "next";
import Nav from "@/components/Nav";
import SubNav from "@/components/SubNav";
import ContactRow from "@/components/ContactRow";
import ScheduleGrid from "@/components/ScheduleGrid";
import Words from "@/components/motion/Words";
import { DayRow, ColumnHead } from "@/components/sections/WeeklySchedule";
import { themes } from "@/content/schedule";
import { contact, weekdayClasses, weekendWorkshops, wa } from "@/content/site";
import Motion from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: "Weekly Yoga Class Schedule · Gokulam, Mysore",
  description:
    "Weekly yoga timetable at Anokhi Garden, Gokulam, Mysore: hip opening, backbending, inversions & handstands classes Mon–Fri at 12:30 and 3:30 PM, and weekend workshops including Ashtanga Transitions.",
  alternates: { canonical: "/offerings/schedule" },
};

export default function SchedulePage() {
  return (
    <>
      <header className="px-6 pt-8 lg:px-14 lg:pt-10">
        <Nav active="Offerings" />
        <SubNav active="Schedule" />
      </header>

      <main>
        <section className="flex flex-col gap-8 px-6 pb-14 pt-20 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:pb-[72px] lg:pt-28">
          <div className="flex flex-col gap-6">
            <p className="label text-halide" data-reveal>
              Schedule — {contact.studio}
            </p>
            <h1 data-words className="display text-[60px] leading-[0.92] sm:text-[96px] lg:text-[128px] lg:leading-[116px]">
              <Words text="A week" /> <Words text="on the mat." className="italic text-halide" />
            </h1>
          </div>
          <div className="flex flex-col gap-3 lg:items-end lg:pb-3" data-reveal>
            <span className="display text-[30px] leading-9 tracking-normal lg:text-[36px] lg:leading-[38px]">Every week</span>
            <span className="label tracking-[0.12em] text-halide">All times IST · Schedule subject to change</span>
          </div>
        </section>

        {/* Desktop: time × day board. Mobile: stacked day list. */}
        <section aria-label="Weekly timetable" className="px-6 pb-28 lg:px-14 lg:pb-[120px]">
          <ScheduleGrid />
          <div className="flex flex-col gap-10 lg:hidden">
            <div className="flex flex-col">
              <ColumnHead title="Weekday classes" meta="Mon — Fri · 90 min" />
              {weekdayClasses.map((d) => (
                <DayRow key={d.day} d={d} dayWidth="w-[72px]" />
              ))}
            </div>
            <div className="flex flex-col bg-shadow px-6 pb-3 pt-7">
              <ColumnHead title="Weekend workshops" meta="Sat — Sun" />
              {weekendWorkshops.map((d, i) => (
                <DayRow key={d.day} d={d} dayWidth="w-[72px]" last={i === weekendWorkshops.length - 1} />
              ))}
            </div>
          </div>
        </section>

        {/* Themes */}
        <section aria-labelledby="themes-title" className="flex flex-col gap-12 px-6 pb-28 lg:px-14 lg:pb-[140px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="themes-title" data-words className="display text-[48px] leading-[52px] tracking-[-0.02em] lg:text-[64px] lg:leading-[64px]">
              <Words text="Four themes," /> <Words text="one week." className="italic text-halide" />
            </h2>
            <span className="label tracking-[0.14em] text-halide" data-reveal>
              Hatha base · All levels with modifications
            </span>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {themes.map((t, i) => (
              <li key={t.title} className="flex flex-col gap-3.5 border-t border-baryta pt-6" data-reveal data-delay={String(i * 0.08)}>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-halide">{t.days}</span>
                <span className="display text-[34px] leading-[38px] tracking-normal lg:text-[36px]">{t.title}</span>
                <span className="text-[15px] leading-[23px] text-halide">{t.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="flex flex-col px-6 pb-10 lg:px-14">
        <div className="flex flex-col gap-10 pb-24 pt-10 lg:flex-row lg:items-end lg:justify-between lg:pb-[120px]">
          <div className="flex flex-col gap-5">
            <p className="label text-halide" data-reveal>
              Details &amp; registration
            </p>
            <h2 data-words className="display text-[52px] leading-[0.95] sm:text-[72px] lg:text-[96px] lg:leading-[88px]">
              <Words text="Save a mat" /> <Words text="for this week." className="italic text-halide" />
            </h2>
            <p className="max-w-[520px] text-[17px] leading-[27px] text-silver" data-reveal>
              Message Jayraj with the class you&rsquo;d like, and he&rsquo;ll share everything you need to join.
            </p>
          </div>
          <a
            href={wa.saveMat}
            target="_blank"
            rel="noopener"
            data-reveal
            className="group flex items-center justify-between gap-12 bg-baryta px-7 py-[22px] text-ink transition-colors hover:bg-white lg:shrink-0"
          >
            <span className="flex flex-col gap-1">
              <span className="display text-[28px] leading-[30px] tracking-normal">WhatsApp Jayraj</span>
              <span className="font-mono text-xs tracking-[0.12em] text-halide-dark">{contact.phoneDisplay}</span>
            </span>
            <span className="font-mono text-sm transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
          </a>
        </div>
        <ContactRow className="border-t border-rule" />
      </footer>
      {/* Last, so the animations start after this page has hydrated */}
      <Motion />
    </>
  );
}
