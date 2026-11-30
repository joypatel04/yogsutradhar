import Link from "next/link";
import Photo from "@/components/Photo";
import Words from "@/components/motion/Words";

export default function Teachings() {
  return (
    <section
      aria-labelledby="teachings-title"
      className="flex flex-col gap-14 px-6 pb-10 pt-28 lg:px-14 lg:pt-40"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-6">
          <p className="label text-halide" data-reveal>
            Teachings
          </p>
          <h2 id="teachings-title" data-words className="display text-[52px] leading-[0.95] sm:text-[80px] lg:text-[96px] lg:leading-[88px]">
            <Words text="Awareness, patience," />
            <br />
            <Words text="presence." className="italic text-halide" />
          </h2>
        </div>
        <div className="flex max-w-[400px] flex-col gap-5 lg:shrink-0 lg:pb-2.5" data-reveal>
          <p className="text-[17px] leading-[27px] text-silver">
            Regular classes, workshops and retreats, across India and internationally, with personal
            guidance for every student in the room.
          </p>
          <Link href="/offerings" className="link-underline w-fit font-mono text-[13px] uppercase tracking-[0.12em] text-baryta">
            See all offerings →
          </Link>
        </div>
      </div>

      <div className="grid gap-4 lg:h-[540px] lg:grid-cols-[1.5fr_1fr]">
        <Photo
          src="/images/teachings-leading-the-room.jpg"
          alt="Jayraj leading a class in Navasana on a sunlit balcony"
          caption="Leading the room"
          className="lg:h-full"
          frameClassName="aspect-[3/2] lg:aspect-auto lg:flex-1"
          sizes="(min-width: 1024px) 800px, 100vw"
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:grid-rows-2">
          <Photo
            src="/images/teachings-demonstrating.jpg"
            alt="Jayraj demonstrating a backbend to students"
            caption="Demonstrating a backbend"
            className="lg:h-full"
            frameClassName="aspect-[3/2] lg:aspect-auto lg:flex-1"
            position="50% 30%"
            sizes="(min-width: 1024px) 520px, 50vw"
          />
          <Photo
            src="/images/teachings-hands-on-assist.jpg"
            alt="Jayraj giving a hands-on assist in a backbend"
            caption="Hands-on assist"
            className="lg:h-full"
            frameClassName="aspect-[3/2] lg:aspect-auto lg:flex-1"
            position="50% 30%"
            sizes="(min-width: 1024px) 520px, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
