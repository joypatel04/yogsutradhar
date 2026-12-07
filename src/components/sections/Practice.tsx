import Link from "next/link";
import Photo from "@/components/Photo";
import Words from "@/components/motion/Words";
import { practices, wa } from "@/content/site";

/** The two main actions (moved here from the hero): the schedule and WhatsApp. */
function Actions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-stretch gap-3 ${className}`} data-reveal>
      <Link
        href="/classes"
        className="group flex flex-1 items-center justify-between gap-8 bg-ink px-5 py-3.5 text-baryta transition-colors hover:bg-rule sm:flex-none"
      >
        <span className="display text-[22px] leading-[26px] tracking-normal">Weekly classes</span>
        <span className="font-mono text-xs transition-transform group-hover:translate-x-1">→</span>
      </Link>
      <a
        href={wa.heroClasses}
        target="_blank"
        rel="noopener"
        className="flex items-center border border-ink px-5 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-baryta"
      >
        WhatsApp ↗
      </a>
    </div>
  );
}

export default function Practice() {
  return (
    <section
      aria-labelledby="practice-title"
      className="flex flex-col gap-14 bg-baryta px-6 py-24 text-ink lg:flex-row lg:items-start lg:gap-20 lg:px-14 lg:py-[140px]"
    >
      <div className="flex flex-col gap-10 lg:w-[600px] lg:shrink-0">
        <Photo
          src="/images/practice-vrschikasana.jpg"
          alt="Jayraj Jadeja in Vrschikasana, scorpion handstand, against a brick wall"
          caption="Vrschikasana"
          captionClassName="text-halide-dark"
          frameClassName="aspect-[600/906]"
          position="40% 50%"
          sizes="(min-width: 1024px) 600px, 100vw"
        />
        {/* Desktop: the two buttons fill the space under the photo */}
        <Actions className="hidden lg:flex" />
      </div>

      <div className="flex flex-1 flex-col gap-8 lg:pt-10">
        <p className="label text-halide-dark" data-reveal>
          The practice
        </p>
        <h2 id="practice-title" data-words className="display text-[56px] leading-[0.92] sm:text-[80px] lg:text-[96px] lg:leading-[88px]">
          <Words text="Meditation" /> <Words text="through" className="italic text-halide-dark" />{" "}
          <Words text="Asana." />
        </h2>
        <p className="max-w-[520px] text-[17px] leading-7 text-rule lg:text-[18px]" data-reveal>
          Every class begins with the breath and builds slowly from there. Whether it is your first
          sun salutation or you are working towards arm balances, hip opening and deep backbends,
          Jayraj meets you where your body is today, with patience.
        </p>
        {/* Phones: the same buttons, right after the intro */}
        <Actions className="lg:hidden" />

        <ul className="flex flex-col pt-4">
          {practices.map((p, i) => (
            <li
              key={p.name}
              data-reveal
              data-delay={String(i * 0.06)}
              className={`group flex items-baseline gap-6 border-t border-ink/15 py-5 ${i === practices.length - 1 ? "border-b" : ""}`}
            >
              <span className="w-10 shrink-0 font-mono text-xs tracking-[0.1em] text-halide-dark">{p.num}</span>
              <span className="display flex-1 text-[28px] leading-9 tracking-normal transition-transform duration-500 group-hover:translate-x-2 lg:text-[32px]">
                {p.name}
              </span>
              <span className="label hidden w-[200px] shrink-0 text-right tracking-[0.12em] text-halide-dark sm:block">
                {p.tag}
              </span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 gap-4 pt-6">
          <Photo
            src="/images/practice-ardha-chakrasana.jpg"
            alt="Ardha Chakrasana, standing backbend"
            caption="Ardha Chakrasana"
            captionClassName="text-halide-dark"
            frameClassName="aspect-[316/250]"
            position="50% 45%"
            sizes="(min-width: 1024px) 320px, 50vw"
          />
          <Photo
            src="/images/practice-ganda-bherundasana.jpg"
            alt="Ganda Bherundasana, chin stand"
            caption="Ganda Bherundasana"
            captionClassName="text-halide-dark"
            frameClassName="aspect-[316/250]"
            position="50% 52%"
            sizes="(min-width: 1024px) 320px, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
