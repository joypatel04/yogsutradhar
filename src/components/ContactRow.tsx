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
      {/* Site credit: the last, quietest item in the line */}
      <a
        href="https://www.instagram.com/__joypatel/"
        target="_blank"
        rel="noopener"
        className={`label whitespace-nowrap !text-[10px] leading-[18px] tracking-[0.14em] transition-colors ${
          light ? "text-halide-dark hover:text-ink" : "text-halide hover:text-baryta"
        }`}
      >
        Designed by <span className="underline decoration-1 underline-offset-[3px]">@__joypatel</span> ↗
      </a>
    </address>
  );
}
