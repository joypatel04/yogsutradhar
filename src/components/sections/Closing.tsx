import Image from "next/image";
import Words from "@/components/motion/Words";
import ContactRow from "@/components/ContactRow";
import { wa } from "@/content/site";

export default function Closing() {
  return (
    <footer
      id="contact"
      className="relative flex flex-col justify-between overflow-clip px-6 pb-10 pt-[460px] sm:pt-[560px] lg:h-[860px] lg:px-14 lg:pt-[120px]"
    >
      {/* Doorway photograph: lights up as the visitor arrives.
          Mobile: full-width band on top fading into black. Desktop: right side, as in Paper. */}
      <div className="absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(180deg,black_55%,transparent_100%)] sm:h-[680px] lg:inset-x-auto lg:right-[-60px] lg:top-[-600px] lg:h-[1672px] lg:w-[940px] lg:[mask-image:linear-gradient(90deg,transparent_0%,black_22%,black_85%,transparent_100%)]">
        <div data-doorway className="absolute inset-0">
          <Image
            src="/images/closing-doorway-natarajasana.jpg"
            alt="Jayraj in a standing pose framed by a carved heritage doorway"
            fill
            sizes="(min-width: 1024px) 940px, 100vw"
            className="object-cover object-[50%_58%] lg:object-center"
          />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-ink/90 via-ink/60 to-ink/15 lg:block" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-linear-to-b from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[240px] bg-linear-to-b from-transparent to-ink/90" />

      <div className="relative flex max-w-[548px] flex-col gap-8">
        <h2 data-words className="display text-[64px] leading-[0.92] sm:text-[96px] lg:text-[120px] lg:leading-[108px]">
          <Words text="Come practise" />
          <br />
          <Words text="in the light." className="italic text-silver" />
        </h2>
        <div className="flex flex-wrap gap-4 pt-2" data-reveal>
          <a
            href={wa.comePractise}
            target="_blank"
            rel="noopener"
            className="bg-baryta px-[26px] py-[18px] font-mono text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white"
          >
            Message on WhatsApp ↗
          </a>
          <a
            href="#schedule"
            className="border border-baryta px-[26px] py-[18px] font-mono text-[13px] uppercase tracking-[0.14em] text-baryta transition-colors hover:bg-baryta hover:text-ink"
          >
            See the schedule
          </a>
        </div>
      </div>

      <ContactRow className="mt-20 border-t border-baryta/25 lg:mt-0" />
    </footer>
  );
}
