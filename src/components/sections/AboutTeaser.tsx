import Link from "next/link";
import Photo from "@/components/Photo";
import Words from "@/components/motion/Words";

export default function AboutTeaser() {
  return (
    <section
      aria-labelledby="about-title"
      className="flex flex-col gap-14 bg-baryta px-6 py-24 text-ink lg:flex-row lg:items-center lg:gap-24 lg:px-14 lg:py-[140px]"
    >
      <div className="flex flex-1 flex-col gap-8">
        <p className="label text-halide-dark" data-reveal>
          About — Gujarat · Himalayas · Rishikesh · Mysore
        </p>
        <h2 id="about-title" data-words className="display text-[52px] leading-[0.95] sm:text-[72px] lg:text-[88px] lg:leading-[84px]">
          <Words text="From the Himalayas" />
          <br />
          <Words text="to Mysore." className="italic text-halide-dark" />
        </h2>
        <p className="max-w-[560px] text-[17px] leading-[29px] text-rule lg:text-[18px]" data-reveal>
          Originally from Gujarat, Jayraj was introduced to the values of Bhakti and Karma Yoga from
          an early age. His practice began in the Himalayas, deepened in Rishikesh, and since 2023
          continues in Mysore under his teacher, Acharya Vijay Kumar.
        </p>
        <Link href="/about" className="link-underline w-fit pt-2 font-mono text-[13px] uppercase tracking-[0.12em]" data-reveal>
          Read his story →
        </Link>
      </div>
      <Photo
        src="/images/about-natarajasana.jpg"
        alt="Jayraj Jadeja in Natarajasana, dancer's pose"
        caption="Natarajasana"
        captionClassName="text-halide-dark"
        className="lg:w-[480px] lg:shrink-0"
        frameClassName="aspect-[480/720]"
        position="45% 40%"
        sizes="(min-width: 1024px) 480px, 100vw"
      />
    </section>
  );
}
