import Photo from "@/components/Photo";
import Words from "@/components/motion/Words";
import { practices } from "@/content/site";

export default function Practice() {
  return (
    <section
      aria-labelledby="practice-title"
      className="flex flex-col gap-14 bg-baryta px-6 py-24 text-ink lg:flex-row lg:items-start lg:gap-20 lg:px-14 lg:py-[140px]"
    >
      <Photo
        src="/images/practice-vrschikasana.jpg"
        alt="Jayraj Jadeja in Vrschikasana, scorpion handstand, against a brick wall"
        caption="Vrschikasana"
        captionClassName="text-halide-dark"
        className="lg:w-[600px] lg:shrink-0"
        frameClassName="aspect-[600/906]"
        position="40% 50%"
        sizes="(min-width: 1024px) 600px, 100vw"
      />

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
