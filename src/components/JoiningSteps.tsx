import Words from "@/components/motion/Words";
import { joiningSteps } from "@/content/offerings";

/** "Just say hello." — three steps to join. Used on the Offerings hub and Workshops. */
export default function JoiningSteps({ label = "How joining works", lastTitle }: { label?: string; lastTitle?: string }) {
  return (
    <section aria-labelledby="joining-title" className="flex flex-col gap-12 px-6 pb-24 pt-10 lg:flex-row lg:gap-20 lg:px-14 lg:pb-[120px]">
      <div className="flex flex-col gap-4 lg:w-[360px] lg:shrink-0">
        <p className="label text-halide" data-reveal>
          {label}
        </p>
        <h2 id="joining-title" data-words className="display text-[44px] leading-[48px] tracking-[-0.02em] lg:text-[50px]">
          <Words text="Just say" /> <Words text="hello." className="italic text-halide" />
        </h2>
      </div>
      <ol className="grid flex-1 gap-8 sm:grid-cols-3">
        {joiningSteps.map((s, i) => (
          <li
            key={s.num}
            data-reveal
            data-delay={String(i * 0.08)}
            className={`flex flex-col gap-3 border-t pt-6 ${i === 0 ? "border-baryta" : "border-rule"}`}
          >
            <span className="display text-[36px] leading-[40px] tracking-normal">{s.num}</span>
            <span className="text-[17px] leading-6">{i === joiningSteps.length - 1 && lastTitle ? lastTitle : s.title}</span>
            <span className="text-[15px] leading-[23px] text-halide">{s.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
