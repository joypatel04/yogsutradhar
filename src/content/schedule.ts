// Class themes and workshop details. The weekly timings themselves live in site.ts
// (weekdayClasses / weekendWorkshops) so the home page, schedule and workshops stay in sync.

export const themes = [
  { days: "Mon · Wed · Sat", title: "Hip Opening", text: "Slow, patient work through hips and lower back that prepares the body for seated postures and lotus." },
  { days: "Tue · Thu · Sun", title: "Backbending", text: "Opening the front body safely through spine, shoulders and breath, with honest progressions." },
  { days: "Tue · Thu · Fri · Sun", title: "Inversions & Handstands", text: "Core and shoulder strength, wall work and balance. Learning to come up, and to fall, with control." },
  { days: "Sat · Workshop", title: "Ashtanga Transitions", text: "Jump-backs, jump-throughs and the in-between moments that link the Ashtanga series." },
];

/** Everything shown for each weekend workshop, keyed by its title in weekendWorkshops. */
export type WorkshopDetail = {
  blurb: string;
  heading: string;
  headingItalic: string;
  photo: { src: string; alt: string; position?: string };
  /** optional extra facts shown beside When and Where */
  level?: string;
  style?: string;
};

export const workshopDetails: Record<string, WorkshopDetail> = {
  "Ashtanga Transitions": {
    blurb: "A morning on the moments that link the series: jump-backs, jump-throughs, floating and landing with the breath. Technique, strength drills and plenty of practice.",
    heading: "Ashtanga,",
    headingItalic: "between the poses.",
    photo: { src: "/images/gallery-virabhadrasana-doorway.jpg", alt: "Jayraj Jadeja in Virabhadrasana II, framed by a carved heritage doorway", position: "50% 55%" },
    level: "Some Ashtanga experience helps",
    style: "Ashtanga Vinyasa",
  },
  "Hip Opening": {
    blurb: "Slow, deep work through the hips and lower back. All levels, with modifications.",
    heading: "Hip opening,",
    headingItalic: "slowly.",
    photo: { src: "/images/gallery-split-class.jpg", alt: "Jayraj demonstrating Hanumanasana", position: "50% 70%" },
    level: "All levels",
  },
  "Inversions & Handstands": {
    blurb: "Core and shoulder strength, wall work, and learning to fall safely.",
    heading: "Upside down,",
    headingItalic: "with control.",
    photo: { src: "/images/gallery-inversions-class.jpg", alt: "Jayraj giving a handstand demonstration", position: "50% 50%" },
  },
  Backbending: {
    blurb: "Opening the chest, shoulders and spine step by step, with the breath leading each backbend a little deeper.",
    heading: "Backbending,",
    headingItalic: "from the heart.",
    photo: { src: "/images/gallery-dhanurasana-assist.jpg", alt: "Jayraj assisting in Dhanurasana", position: "42% 50%" },
  },
};

export const dayNames: Record<string, string> = {
  Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday",
};
