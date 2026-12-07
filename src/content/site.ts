/**
 * Search engines. false = every page is marked "noindex" and robots.txt stops pointing at the
 * sitemap, so Google keeps the site out of results. Flip to true once Jayraj approves the content.
 */
export const SITE_INDEXABLE = false;

// Single source of truth for the landing page copy that changes over time.
// Weekly schedule edits only need to happen here.

export const contact = {
  name: "Jayraj Jadeja",
  brand: "Yogsutradhar",
  phoneDisplay: "+91 90169 69121",
  phoneE164: "+919016969121",
  email: "yogsutradhar@gmail.com",
  instagram: "yogsutradhar",
  location: "Gokulam · Mysore, India",
  studio: "Anokhi Garden, Gokulam, Mysore",
};

/** WhatsApp link with a pre-filled message. */
export const whatsappWith = (message: string) =>
  `https://wa.me/919016969121?text=${encodeURIComponent(message)}`;

/** Every WhatsApp button gets a message that matches where it was tapped. */
export const wa = {
  general: whatsappWith("Hi Jayraj, I found your website and I'd love to know more about practising with you."),
  heroClasses: whatsappWith("Hi Jayraj, I'd like to join one of your classes at Anokhi Garden. Which session would suit me?"),
  comePractise: whatsappWith("Hi Jayraj, I'd like to come and practise with you in Mysore. Could you share the details?"),
  afterStory: whatsappWith("Hi Jayraj, I just read your story and would love to practise with you."),
  armBalancing: whatsappWith("Hi Jayraj, I'm interested in the Art of Arm Balancing classes. When is the next one?"),
  privateSession: whatsappWith("Hi Jayraj, I'd like to book a private 1:1 session. What times are available?"),
  retreat: whatsappWith("Hi Jayraj, I'd like to invite you to teach a retreat or workshop with our community."),
  notSure: whatsappWith("Hi Jayraj, I'm not sure which class is right for me. Could you help me choose?"),
  saveMat: whatsappWith("Hi Jayraj, I'd like to join a class this week. Which one would suit me?"),
  pranayama: whatsappWith("Hi Jayraj, I'd like to learn Pranayama and Chanting with you. How can I join?"),
  workshop: whatsappWith("Hi Jayraj, I'd like to join one of your weekend workshops. Which one would you recommend for me?"),
};
/** Kept for older imports; the general enquiry message. */
export const whatsappUrl = wa.general;
export const instagramUrl = `https://www.instagram.com/${contact.instagram}/`;
export const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Anokhi+Garden+Gokulam+Mysuru";

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Classes", href: "/classes" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const practices = [
  { num: "i.", name: "Ashtanga Vinyasa", tag: "Mysore tradition" },
  { num: "ii.", name: "Hatha Yoga", tag: "Group" },
  { num: "iii.", name: "Inversions & backbends", tag: "Group" },
  { num: "iv.", name: "Hip opening", tag: "Group" },
  { num: "v.", name: "Private one-to-one", tag: "In Mysore" },
  { num: "vi.", name: "Pranayama & Chanting", tag: "Within classes" },
];

type Slot = { time: string; title: string };
type Day = { day: string; slots: Slot[] };

export const weekdayClasses: Day[] = [
  { day: "Mon", slots: [{ time: "3:30 PM", title: "Hip Opening" }] },
  {
    day: "Tue",
    slots: [
      { time: "12:30 PM", title: "Backbending" },
      { time: "3:30 PM", title: "Inversions & Handstands" },
    ],
  },
  { day: "Wed", slots: [{ time: "3:30 PM", title: "Hip Opening" }] },
  {
    day: "Thu",
    slots: [
      { time: "12:30 PM", title: "Inversions & Handstands" },
      { time: "3:30 PM", title: "Backbending" },
    ],
  },
  { day: "Fri", slots: [{ time: "3:30 PM", title: "Inversions & Handstands" }] },
];

export const weekendWorkshops: Day[] = [
  {
    day: "Sat",
    slots: [
      { time: "10:30 AM", title: "Ashtanga Transitions" },
      { time: "3:30 PM", title: "Hip Opening" },
    ],
  },
  {
    day: "Sun",
    slots: [
      { time: "12:30 PM", title: "Inversions & Handstands" },
      { time: "3:30 PM", title: "Backbending" },
    ],
  },
];
