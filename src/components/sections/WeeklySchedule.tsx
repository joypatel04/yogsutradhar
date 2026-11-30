import Link from "next/link";
import Words from "@/components/motion/Words";
import { contact, weekdayClasses, weekendWorkshops } from "@/content/site";

type Day = (typeof weekdayClasses)[number];

export function DayRow({ d, dayWidth, last }: { d: Day; dayWidth: string; last?: boolean }) {
  return (
    <div data-reveal className={`flex items-baseline gap-6 py-[22px] ${last ? "" : "border-b border-rule"}`}>
      <span className={`display shrink-0 text-[34px] leading-9 tracking-normal ${dayWidth}`}>{d.day}</span>
      <div className="flex flex-1 flex-col gap-2.5">
        {d.slots.map((s) => (
          <div key={s.time + s.title} className="flex items-baseline gap-6">
            <span className="w-24 shrink-0 font-mono text-[13px] leading-5 tracking-[0.08em] text-contact">{s.time}</span>
            <span className="text-[17px] leading-[26px] lg:text-[19px]">{s.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ColumnHead({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-baryta pb-5">
      <span className="label text-baryta">{title}</span>
      <span className="label tracking-[0.12em] text-halide">{meta}</span>
    </div>
  );
}

export default function WeeklySchedule() {
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="flex flex-col gap-14 px-6 pb-28 pt-28 lg:px-14 lg:pb-[140px] lg:pt-40">
      <div className="flex flex-col gap-6">
        <p className="label text-halide" data-reveal>
          Weekly schedule — {contact.studio}
        </p>
        <h2 id="schedule-title" data-words className="display text-[52px] leading-[0.95] sm:text-[80px] lg:text-[96px] lg:leading-[88px]">
          <Words text="A week" /> <Words text="on the mat." className="italic text-halide" />
        </h2>
      </div>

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

      <div className="-mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between" data-reveal>
        <span className="label tracking-[0.12em] text-halide">All times IST · Schedule subject to change</span>
        <div className="flex gap-10">
          <Link href="/offerings/workshops" className="link-underline font-mono text-[13px] uppercase tracking-[0.12em]">
            Weekend workshops →
          </Link>
          <Link href="/offerings/schedule" className="link-underline font-mono text-[13px] uppercase tracking-[0.12em]">
            Full schedule →
          </Link>
        </div>
      </div>
    </section>
  );
}
