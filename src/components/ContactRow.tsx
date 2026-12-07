import { contact, instagramUrl } from "@/content/site";
import InstagramIcon from "@/components/InstagramIcon";

/** Footer contact line shared by every page. */
export default function ContactRow({ className = "", light = false }: { className?: string; /** on a white section */ light?: boolean }) {
  const link = `label leading-[18px] tracking-[0.14em] ${light ? "text-rule hover:text-ink" : "text-silver hover:text-baryta"}`;
  return (
    <address
      className={`relative grid grid-cols-1 gap-4 pt-6 not-italic sm:grid-cols-2 lg:flex lg:items-end lg:justify-between ${className}`}
      data-reveal
    >
      <span className="display text-[26px] leading-[30px] tracking-[-0.01em]">{contact.name}</span>
      <a href={instagramUrl} target="_blank" rel="noopener" className={`flex items-center gap-1.5 ${link}`}>
        <InstagramIcon size={14} />
        @{contact.instagram} ↗
      </a>
      <a href={`tel:${contact.phoneE164}`} className={link}>
        {contact.phoneDisplay}
      </a>
      <a href={`mailto:${contact.email}`} className={link}>
        {contact.email}
      </a>
      <span className={`label leading-[18px] tracking-[0.14em] ${light ? "text-rule" : "text-silver"}`}>{contact.location}</span>
      {/* Year, with the site credit tucked directly under it */}
      <span className={`label relative flex flex-col gap-1 leading-[18px] tracking-[0.14em] ${light ? "text-halide-dark" : "text-halide"}`}>
        <span>© 2026</span>
        {/* Reads as the second line of the year: same grey, a size smaller. On desktop it hangs under the year. */}
        <a
          href="https://www.instagram.com/__joypatel/"
          target="_blank"
          rel="noopener"
          className={`whitespace-nowrap text-[10px] leading-4 transition-colors lg:absolute lg:right-0 lg:top-full lg:pt-1 ${
            light ? "hover:text-ink" : "hover:text-baryta"
          }`}
        >
          Site by <span className="underline decoration-1 underline-offset-[3px]">@__joypatel</span> ↗
        </a>
      </span>
    </address>
  );
}
