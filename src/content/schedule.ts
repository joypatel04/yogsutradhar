// Class themes and workshop details. The weekly timings themselves live in site.ts
// (weekdayClasses / weekendWorkshops) so the home page, schedule and workshops stay in sync.

export const themes = [
  { days: "Mon · Wed · Sat", title: "Hip Opening", text: "Slow, patient work through hips and lower back that prepares the body for seated postures and lotus." },
  { days: "Tue · Thu · Sun", title: "Backbending", text: "Opening the front body safely through spine, shoulders and breath, with honest progressions." },
  { days: "Tue · Thu · Fri · Sun", title: "Inversions & Handstands", text: "Core and shoulder strength, wall work and balance. Learning to come up, and to fall, with control." },
  { days: "Sat · Workshop", title: "Ashtanga Transitions", text: "Jump-backs, jump-throughs and the in-between moments that link the Ashtanga series." },
];

/** Long-form copy for each weekend workshop, keyed by its title in weekendWorkshops. */
export const workshopDetails: Record<string, { blurb: string }> = {
  "Ashtanga Transitions": {
    blurb: "A morning on the moments that link the series: jump-backs, jump-throughs, floating and landing with the breath. Technique, strength drills and plenty of practice.",
  },
  "Hip Opening": { blurb: "Slow, deep work through the hips and lower back. All levels, with modifications." },
  "Inversions & Handstands": { blurb: "Core and shoulder strength, wall work, and learning to fall safely." },
  Backbending: { blurb: "Opening the front body safely, with honest progressions towards deeper backbends." },
};

export const dayNames: Record<string, string> = {
  Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday",
};
