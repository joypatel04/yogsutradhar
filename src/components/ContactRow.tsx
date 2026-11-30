import { contact, instagramUrl } from "@/content/site";

/** Footer contact line shared by every page. */
export default function ContactRow({ className = "" }: { className?: string }) {
  return (
    <address
      className={`relative grid grid-cols-1 gap-4 pt-6 not-italic sm:grid-cols-2 lg:flex lg:items-end lg:justify-between ${className}`}
      data-reveal
    >
      <span className="display text-[26px] leading-[30px] tracking-[-0.01em]">{contact.name}</span>
      <a href={instagramUrl} target="_blank" rel="noopener" className="label leading-[18px] tracking-[0.14em] text-silver hover:text-baryta">
        @{contact.instagram} ↗
      </a>
      <a href={`tel:${contact.phoneE164}`} className="label leading-[18px] tracking-[0.14em] text-silver hover:text-baryta">
        {contact.phoneDisplay}
      </a>
      <a href={`mailto:${contact.email}`} className="label leading-[18px] tracking-[0.14em] text-silver hover:text-baryta">
        {contact.email}
      </a>
      <span className="label leading-[18px] tracking-[0.14em] text-silver">{contact.location}</span>
      <span className="label leading-[18px] tracking-[0.14em] text-halide">© 2026</span>
    </address>
  );
}
