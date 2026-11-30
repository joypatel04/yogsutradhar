import { wa } from "@/content/site";

// Offerings hub copy. Rules: no "small group", no fees wording, no online classes (not teaching online now).

export type Offer = {
  id?: string; // anchor id for deep links (e.g. /offerings#private)
  num: string;
  title: string;
  text: string;
  meta: string[];
  cta: { label: string; href: string; external?: boolean };
};

export type OfferGroup = {
  title: string;
  titleItalic: string;
  tag: string;
  photo: { src: string; alt: string; caption: string; position?: string };
  offers: Offer[];
};

export const offeringSubNav = [
  { label: "Overview", href: "/offerings" },
  { label: "Schedule", href: "/offerings/schedule" },
  { label: "Workshops", href: "/offerings/workshops" },
  { label: "Private 1:1", href: "/offerings#private" },
  { label: "Retreats", href: "/offerings#retreats" },
];

export function offerGroups(): OfferGroup[] {
  return [
    {
      title: "In the room,",
      titleItalic: "Mysore",
      tag: "A — Studio",
      photo: {
        src: "/images/offerings-group-class.jpg",
        alt: "Students resting in a supported pose during a group class at Anokhi Garden",
        caption: "Anokhi Garden — Gokulam, Mysore",
      },
      offers: [
        {
          id: "group-classes",
          num: "01",
          title: "Group classes",
          text: "Traditional Hatha flow blended with focused work on backbending, hip opening and inversions. Fluid transitions that build openness, strength and balance, grounding and expansive at once.",
          meta: ["90 min", "Group class", "Mon — Fri"],
          cta: { label: "See schedule →", href: "/offerings/schedule" },
        },
        {
          id: "arm-balancing",
          num: "02",
          title: "Art of Arm Balancing",
          text: "The body–mind connection through strength and stability. Different entries into arm balances, practised as something both playful and meditative: a practice of presence.",
          meta: ["90 min", "Group class"],
          cta: { label: "Ask on WhatsApp →", href: wa.armBalancing, external: true },
        },
        {
          id: "workshops",
          num: "03",
          title: "Weekend workshops",
          text: "One subject, explored in depth every Saturday and Sunday: Ashtanga transitions, hip opening, inversions and handstands, backbending. Come for one, or build a weekend.",
          meta: ["Sat — Sun", "10:30 · 12:30 · 3:30", "Workshop"],
          cta: { label: "See workshops →", href: "/offerings/workshops" },
        },
      ],
    },
    {
      title: "One to one,",
      titleItalic: "and beyond",
      tag: "B — Private & travel",
      photo: {
        src: "/images/offerings-utthita-parsvakonasana.jpg",
        alt: "Jayraj in Utthita Parsvakonasana on a beach",
        caption: "Utthita Parsvakonasana",
        position: "50% 55%",
      },
      offers: [
        {
          id: "private",
          num: "04",
          title: "Private 1:1",
          text: "Sessions built around your body and your goals: starting out, deepening an Ashtanga practice, or working towards one posture.",
          meta: ["By appointment", "Daily · 9 AM — 5 PM", "In Mysore"],
          cta: { label: "Book a time →", href: wa.privateSession, external: true },
        },
        {
          id: "retreats",
          num: "05",
          title: "Retreats & guest workshops",
          text: "Multi-day retreats and travelling workshops across India and abroad, for studios and communities that want to invite Jayraj to teach.",
          meta: ["India & abroad", "Multi-day", "On invitation"],
          cta: { label: "Host Jayraj →", href: wa.retreat, external: true },
        },
      ],
    },
  ];
}

export const joiningSteps = [
  { num: "i.", title: "Message on WhatsApp", text: "Tell Jayraj which class, workshop or session you're interested in, and a little about your practice." },
  { num: "ii.", title: "Get the details", text: "He replies with timings, what to bring, and answers any questions about your practice." },
  { num: "iii.", title: "Show up", text: "Confirm your place, then just bring yourself, a mat if you have one, and an open mind." },
];
