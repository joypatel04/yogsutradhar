import { weekdayClasses, weekendWorkshops } from "@/content/site";

const DAYS = [...weekdayClasses.map((d) => ({ ...d, workshop: false })), ...weekendWorkshops.map((d) => ({ ...d, workshop: true }))];

// "10:30 AM" -> minutes, for sorting time rows
const toMin = (t: string) => {
  const [hm, ap] = t.split(" ");
  const [h, m] = hm.split(":").map(Number);
  return ((h % 12) + (ap === "PM" ? 12 : 0)) * 60 + m;
};
const TIMES = [...new Set(DAYS.flatMap((d) => d.slots.map((s) => s.time)))].sort((a, b) => toMin(a) - toMin(b));

/** Desktop time × day board for the fixed weekly schedule (no dates — it repeats every week). */
export default function ScheduleGrid() {
  const col = "w-[calc((100%-124px)/7)] shrink-0 border-l border-rule";
  return (
    <div className="hidden flex-col lg:flex" role="table" aria-label="Weekly class schedule">
      <div role="row" className="flex border-t border-baryta">
        <div role="columnheader" className="w-[124px] shrink-0 py-5">
          <span className="label tracking-[0.14em] text-halide">Time</span>
        </div>
        {DAYS.map((d) => (
          <div key={d.day} role="columnheader" className={`${col} flex flex-col gap-1.5 px-4 py-5 ${d.workshop ? "bg-shadow" : ""}`}>
            <span className={`label tracking-[0.14em] ${d.workshop ? "text-baryta" : "text-halide"}`}>{d.workshop ? "Workshop" : "Class"}</span>
            <span className="display text-[34px] leading-9 tracking-normal">{d.day}</span>
          </div>
        ))}
      </div>
      {TIMES.map((t, ti) => {
        const [hm, ap] = t.split(" ");
        return (
          <div key={t} role="row" className={`flex min-h-[150px] border-t border-rule ${ti === TIMES.length - 1 ? "border-b" : ""}`} data-reveal>
            <div role="rowheader" className="w-[124px] shrink-0 py-5">
              <span className="display text-[28px] leading-[30px] tracking-normal">
                {hm}
                <span className="font-mono text-[11px] tracking-[0.1em] text-halide"> {ap}</span>
              </span>
            </div>
            {DAYS.map((d) => {
              const s = d.slots.find((x) => x.time === t);
              return (
                <div key={d.day} role="cell" className={`${col} flex p-3 ${d.workshop ? "bg-shadow" : ""}`}>
                  {s ? (
                    <div
                      className={`flex flex-1 flex-col justify-between gap-4 p-3.5 ${
                        d.workshop ? "bg-baryta text-ink" : "border border-rule-strong"
                      }`}
                    >
                      <span className="text-[16px] font-medium leading-[21px]">{s.title}</span>
                      <span className={`font-mono text-[11px] tracking-[0.12em] ${d.workshop ? "text-halide-dark" : "text-halide"}`}>
                        {d.workshop ? "WORKSHOP" : "90 MIN"}
                      </span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
