import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ContactRow from "@/components/ContactRow";
import Words from "@/components/motion/Words";
import { contact, instagramUrl, mapsUrl, wa } from "@/content/site";
import Motion from "@/components/motion/Motion";

export const metadata: Metadata = {
  title: "Contact · Practise Yoga with Jayraj in Mysore",
  description:
    "Message Jayraj Jadeja on WhatsApp to join a class, weekend workshop or private session at Anokhi Garden, Gokulam, Mysore, or to invite him to teach a retreat.",
  alternates: { canonical: "/contact" },
};

const reasons = [
  { num: "i.", title: "Join a class", text: "Weekday group classes at Anokhi Garden.", href: wa.heroClasses },
  { num: "ii.", title: "Reserve a workshop", text: "One subject, every Saturday and Sunday.", href: wa.workshop },
  { num: "iii.", title: "Book a private 1:1", text: "Built around your body and your goals.", href: wa.privateSession },
  { num: "iv.", title: "Host a retreat", text: "Invite Jayraj to teach your community.", href: wa.retreat },
];

const channels = [
  { k: "Email", v: contact.email, href: `mailto:${contact.email}` },
  { k: "Instagram", v: `@${contact.instagram}`, href: instagramUrl },
];

export default function ContactPage() {
  return (
    <>
      <header className="px-6 pt-8 lg:px-14 lg:pt-10">
        <Nav active="Contact" />
      </header>

      <main>
        <section className="flex flex-col gap-8 px-6 pb-16 pt-24 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:pb-20 lg:pt-[140px]">
          <div className="flex flex-col gap-6">
            <p className="label text-halide" data-reveal>
              Contact — {contact.location}
            </p>
            <h1 data-words className="display text-[72px] leading-[0.9] sm:text-[112px] lg:text-[152px] lg:leading-[136px]">
              <Words text="Just say" /> <Words text="hello." className="italic text-halide" />
            </h1>
          </div>
          <p className="max-w-[380px] text-[17px] leading-[27px] text-silver lg:shrink-0 lg:pb-3" data-reveal>
            Tell Jayraj a little about your practice and what you&rsquo;re looking for. He replies
            personally, usually the same day.
          </p>
        </section>

        {/* Ways to reach him + studio */}
        <section className="grid gap-16 px-6 pb-24 lg:grid-cols-[1.2fr_1fr] lg:gap-24 lg:px-14 lg:pb-[120px]">
          <ul className="flex flex-col">
            {/* One number, two ways to use it */}
            <li data-reveal className="flex flex-col gap-5 border-t border-rule py-6 sm:flex-row sm:items-end sm:justify-between">
              <span className="flex flex-col gap-1">
                <span className="label tracking-[0.14em] text-halide">Phone</span>
                <span className="display text-[30px] leading-9 tracking-normal sm:text-[40px] sm:leading-[46px]">
                  {contact.phoneDisplay}
                </span>
                <span className="text-[14px] leading-5 text-halide">WhatsApp is the fastest way to reach him</span>
              </span>
              <span className="flex gap-3">
                <a
                  href={wa.general}
                  target="_blank"
                  rel="noopener"
                  className="bg-baryta px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:bg-white"
                >
                  WhatsApp ↗
                </a>
                <a
                  href={`tel:${contact.phoneE164}`}
                  className="border border-[#5a5a5a] px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-baryta transition-colors hover:border-baryta"
                >
                  Call
                </a>
              </span>
            </li>
            {channels.map((c, i) => (
              <li key={c.k} data-reveal data-delay={String((i + 1) * 0.06)}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener" : undefined}
                  className={`group flex items-baseline justify-between gap-6 border-t border-rule py-6 ${i === channels.length - 1 ? "border-b" : ""}`}
                >
                  <span className="flex flex-col gap-1">
                    <span className="label tracking-[0.14em] text-halide">{c.k}</span>
                    <span className="display text-[30px] leading-9 tracking-normal break-all transition-transform duration-500 group-hover:translate-x-2 sm:text-[40px] sm:leading-[46px]">
                      {c.v}
                    </span>
                  </span>
                  <span className="font-mono text-sm text-halide transition-colors group-hover:text-baryta">↗</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-6 lg:pt-6" data-reveal>
            <p className="label text-halide">The studio</p>
            <p className="display text-[40px] leading-[44px] tracking-[-0.02em]">
              Anokhi Garden, <span className="italic text-halide">Gokulam</span>
            </p>
            <p className="text-[16px] leading-[26px] text-silver">
              Group classes and weekend workshops are held at Anokhi Garden in Gokulam, Mysuru, Karnataka.
              Private sessions by appointment.
            </p>
            <a href={mapsUrl} target="_blank" rel="noopener" className="link-underline w-fit font-mono text-[13px] uppercase tracking-[0.12em]">
              Open in Google Maps ↗
            </a>
          </div>
        </section>

        {/* What are you writing about? */}
        <section aria-labelledby="reasons-title" className="flex flex-col gap-10 px-6 pb-24 lg:px-14 lg:pb-[120px]">
          <h2 id="reasons-title" data-words className="display text-[44px] leading-[48px] tracking-[-0.02em] lg:text-[56px] lg:leading-[56px]">
            <Words text="What would you" /> <Words text="like to do?" className="italic text-halide" />
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <li key={r.title} data-reveal data-delay={String(i * 0.06)}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener"
                  className="group flex h-full flex-col gap-3 border border-rule p-6 transition-colors hover:border-baryta hover:bg-shadow"
                >
                  <span className="display text-[30px] leading-8 tracking-normal text-halide">{r.num}</span>
                  <span className="text-[19px] leading-7">{r.title}</span>
                  <span className="text-[15px] leading-[23px] text-halide">{r.text}</span>
                  <span className="mt-auto pt-4 font-mono text-xs tracking-[0.12em] text-baryta transition-transform group-hover:translate-x-1">
                    MESSAGE ON WHATSAPP →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="flex flex-col px-6 pb-10 lg:px-14">
        <ContactRow className="border-t border-rule" />
      </footer>
      {/* Last, so the animations start after this page has hydrated */}
      <Motion />
    </>
  );
}
