import Image from "next/image";
import Nav from "@/components/Nav";
import Words from "@/components/motion/Words";
import Spotlight from "@/components/motion/Spotlight";
import HeroVideo from "@/components/motion/HeroVideo";
import HeroSoundButton from "@/components/motion/HeroSoundButton";
import { wa } from "@/content/site";

export default function Hero() {
  return (
    <header
      data-hero
      className="relative flex min-h-[100svh] flex-col justify-between overflow-clip px-6 py-8 lg:h-[900px] lg:min-h-0 lg:px-14 lg:py-10"
    >
      {/* Photograph — right half on desktop, top band on mobile */}
      <div className="absolute inset-x-0 top-0 h-[62svh] lg:inset-y-0 lg:left-1/2 lg:right-0 lg:h-auto">
        <div
          data-develop
          className="absolute inset-0 [mask-image:linear-gradient(180deg,black_55%,transparent_100%)] lg:[mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.15)_12%,rgba(0,0,0,0.55)_28%,black_48%)]"
        >
          <Image
            src="/images/practice-flow-smile.jpg"
            alt="Jayraj Jadeja smiling at the camera in Vrschikasana"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_45%]"
            quality={85}
          />
          {/* TEST: the still above is the video's first frame, so the clip takes over seamlessly ~1s after landing */}
          <HeroVideo id="hero-video" src="/video/practice-flow.mp4" start={2.6} />
        </div>
        <Spotlight />
        <div className="absolute inset-x-0 bottom-0 h-[240px] bg-linear-to-b from-transparent to-ink/85" />
        {/* Sound toggle sits outside the faded mask so it stays crisp */}
        {/* Desktop: sound toggle in the video's bottom-right corner (phones: beside the Sanskrit line below) */}
        <div className="absolute bottom-10 right-14 z-20 hidden lg:block">
          <HeroSoundButton />
        </div>
      </div>

      <Nav />

      <div className="relative z-10 mt-[46svh] flex max-w-[680px] flex-col gap-6 lg:mt-0 lg:gap-7">
        <div className="flex items-center justify-between gap-4">
          <p
            lang="sa"
            data-reveal
            data-delay="0.1"
            className="font-sanskrit text-[16px] leading-6 text-contact lg:text-[18px] lg:leading-[28px]"
          >
            तपस, स्वाध्याय, ईश्वर प्रणिधान
          </p>
          <div className="lg:hidden">
            <HeroSoundButton />
          </div>
        </div>
        <h1
          data-words
          className="display text-[64px] leading-[0.9] text-baryta sm:text-[96px] lg:text-[132px] lg:leading-[116px]"
        >
          <Words text="Meditation" />{" "}
          <Words text="through" className="italic text-halide" />{" "}
          <Words text="Asana." />
        </h1>
        <div className="flex flex-col gap-7 pt-1" data-reveal data-delay="0.9">
          <p className="max-w-[460px] text-[16px] leading-[26px] text-silver lg:text-[17px]">
            Ashtanga &amp; Hatha yoga in Gokulam, Mysore. Regular classes, workshops and private
            sessions.
          </p>
          <div className="flex flex-wrap items-stretch gap-3">
            <a
              href="#schedule"
              className="group flex items-center gap-8 bg-baryta px-5 py-3.5 text-ink transition-colors hover:bg-white"
            >
              <span className="display text-[22px] leading-[26px] tracking-normal">
                This week&rsquo;s classes
              </span>
              <span className="font-mono text-xs transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href={wa.heroClasses}
              target="_blank"
              rel="noopener"
              className="flex items-center border border-[#5a5a5a] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-baryta transition-colors hover:border-baryta"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
