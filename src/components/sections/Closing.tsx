import Image from "next/image";
import Link from "next/link";
import Words from "@/components/motion/Words";
import ContactRow from "@/components/ContactRow";
import { wa } from "@/content/site";

export default function Closing() {
  return (
    <footer
      id="contact"
      className="relative flex flex-col justify-between overflow-clip bg-baryta px-6 pb-10 pt-[460px] sm:pt-[560px] lg:h-[860px] lg:px-14 lg:pt-[120px] text-ink"
    >
      {/* Doorway photograph: lights up as the visitor arrives.
          Mobile: full-width band on top fading into the white ground. Desktop: right side, as in Paper. */}
      <div className="absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(180deg,black_55%,transparent_100%)] sm:h-[680px] lg:inset-x-auto lg:right-[-60px] lg:top-[-600px] lg:h-[1672px] lg:w-[940px] lg:[mask-image:linear-gradient(90deg,transparent_0%,black_35%,black_88%,transparent_100%)]">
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

      <div className="relative flex max-w-[548px] flex-col gap-8">
        <h2 data-words className="display text-[64px] leading-[0.92] sm:text-[96px] lg:text-[120px] lg:leading-[108px]">
          <Words text="Come practise" />
          <br />
          <Words text="in the light." className="italic text-halide-dark" />
        </h2>
        <div className="flex flex-wrap gap-4 pt-2" data-reveal>
          <a
            href={wa.comePractise}
            target="_blank"
            rel="noopener"
            className="bg-ink px-[26px] py-[18px] font-mono text-[13px] uppercase tracking-[0.14em] text-baryta transition-colors hover:bg-rule"
          >
            Message on WhatsApp ↗
          </a>
          <Link
            href="/classes"
            className="border border-ink px-[26px] py-[18px] font-mono text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-baryta"
          >
            See the schedule
          </Link>
        </div>
      </div>

      {/* Solid strip: the photo stops cleanly at this line instead of running under the text */}
      <ContactRow light className="-mx-6 -mb-10 mt-20 border-t border-ink/20 bg-baryta px-6 pb-10 lg:-mx-14 lg:mt-0 lg:px-14" />
    </footer>
  );
}
