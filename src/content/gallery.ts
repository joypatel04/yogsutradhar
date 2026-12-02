// The gallery, one line per photo. Jayraj wants 20–25 photos at most.
// To add a photo: drop it in /public/images, add a line to the right roll (w/h = pixel size).
// The page shows black & white; a `color` file, if given, is what opens full screen.
// Captions are the asana name only (or left out).

export type Roll = "asanas" | "classes";

export type GalleryPhoto = {
  /** black & white image shown on the page (for a video: its poster frame) */
  src: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
  roll: Roll;
  /** colour original, shown only in the full-screen viewer */
  color?: string;
  /** a short clip: `video` loops silently in black & white on the page, `videoColor` plays full screen */
  video?: string;
  videoColor?: string;
  /** second the clip starts from (matches the still in `src`) */
  start?: number;
  /** object-position when the frame crops the photo */
  position?: string;
};

export const rolls: { id: Roll; num: string; title: string; note: string }[] = [
  { id: "asanas", num: "i.", title: "Asanas", note: "Practice" },
  { id: "classes", num: "ii.", title: "Classes & Workshops", note: "Teaching" },
];

export const gallery: GalleryPhoto[] = [
  // i. Asanas: Jayraj on his own
  { roll: "asanas", src: "/images/practice-flow-smile.jpg", start: 2.6, video: "/video/practice-flow.mp4", videoColor: "/video/practice-flow-color.mp4", w: 720, h: 1280, alt: "Jayraj Jadeja moving through a sequence of asanas in the shala" },
  { roll: "asanas", src: "/images/hero-bhujangasana.jpg", w: 1600, h: 2000, alt: "Jayraj Jadeja in Bhujangasana in window light", caption: "Bhujangasana" },
  { roll: "asanas", src: "/images/practice-vrschikasana.jpg", w: 1600, h: 2000, alt: "Jayraj Jadeja in Vrschikasana against a brick wall", caption: "Vrschikasana" },
  { roll: "asanas", src: "/images/gallery-virabhadrasana-doorway.jpg", color: "/images/gallery-virabhadrasana-doorway-color.jpg", w: 1080, h: 1331, alt: "Jayraj Jadeja in Virabhadrasana II, framed by a carved heritage doorway", caption: "Virabhadrasana II" },
  { roll: "asanas", src: "/images/about-natarajasana.jpg", w: 1400, h: 1834, alt: "Jayraj Jadeja in Natarajasana", caption: "Natarajasana" },
  { roll: "asanas", src: "/images/gallery-vasisthasana.jpg", color: "/images/gallery-vasisthasana-color.jpg", w: 1080, h: 1669, alt: "Jayraj Jadeja in Vasisthasana, holding his big toe", caption: "Vasisthasana" },
  { roll: "asanas", src: "/images/practice-ganda-bherundasana.jpg", w: 941, h: 1672, alt: "Jayraj Jadeja in Ganda Bherundasana", caption: "Ganda Bherundasana" },
  { roll: "asanas", src: "/images/gallery-press-handstand.jpg", color: "/images/gallery-press-handstand-color.jpg", w: 1080, h: 1924, alt: "Jayraj Jadeja pressing up into a handstand" },
  { roll: "asanas", src: "/images/about-handstand-pavilion.jpg", w: 1200, h: 1628, alt: "Jayraj Jadeja in a handstand variation with one leg in half lotus, framed by a carved pavilion", caption: "Adho Mukha Vrksasana, variation", position: "45% 80%" },
  { roll: "asanas", src: "/images/practice-ardha-chakrasana.jpg", w: 1000, h: 1250, alt: "Jayraj Jadeja in Ardha Chakrasana", caption: "Ardha Chakrasana" },
  { roll: "asanas", src: "/images/offerings-utthita-parsvakonasana.jpg", w: 1000, h: 1338, alt: "Jayraj Jadeja in Utthita Parsvakonasana on a beach", caption: "Utthita Parsvakonasana" },
  { roll: "asanas", src: "/images/gallery-lake-utkatasana.jpg", color: "/images/gallery-lake-utkatasana-color.jpg", w: 1445, h: 2000, alt: "Jayraj Jadeja in Utkatasana by a lake", caption: "Utkatasana" },
  { roll: "asanas", src: "/images/gallery-straddle-handstand.jpg", color: "/images/gallery-straddle-handstand-color.jpg", w: 1500, h: 2000, alt: "Jayraj Jadeja in a straddle handstand on the grass" },
  { roll: "asanas", src: "/images/gallery-guruji-assist.jpg", color: "/images/gallery-guruji-assist-color.jpg", w: 1500, h: 2000, alt: "Jayraj Jadeja being assisted by Guruji in a standing forward fold" },
  { roll: "asanas", src: "/images/gallery-bike-backbend.jpg", color: "/images/gallery-bike-backbend-color.jpg", w: 1558, h: 2000, alt: "Jayraj Jadeja in a standing backbend on a motorcycle by a Himalayan lake" },
  { roll: "asanas", src: "/images/closing-doorway-natarajasana.jpg", w: 1900, h: 3380, alt: "Jayraj Jadeja in a standing balance, framed by a carved heritage doorway", position: "50% 55%" },

  // ii. Classes & Workshops: Jayraj with students
  { roll: "classes", src: "/images/gallery-samasthiti.jpg", color: "/images/gallery-samasthiti-color.jpg", w: 2000, h: 1333, alt: "Jayraj leading a class in Samasthitih", caption: "Samasthitih" },
  { roll: "classes", src: "/images/gallery-trikonasana-assist.jpg", color: "/images/gallery-trikonasana-assist-color.jpg", w: 1333, h: 2000, alt: "Jayraj assisting in Utthita Trikonasana", caption: "Utthita Trikonasana" },
  { roll: "classes", src: "/images/gallery-dhanurasana-assist.jpg", color: "/images/gallery-dhanurasana-assist-color.jpg", w: 2000, h: 1480, alt: "Jayraj assisting in Dhanurasana", caption: "Dhanurasana" },
  { roll: "classes", src: "/images/gallery-balcony-silhouette.jpg", color: "/images/gallery-balcony-silhouette-color.jpg", w: 2000, h: 1333, alt: "Jayraj teaching a class on a balcony" },
  { roll: "classes", src: "/images/gallery-class-seated-circle.jpg", color: "/images/gallery-class-seated-circle-color.jpg", w: 1080, h: 840, alt: "Jayraj seated in front of his class, smiling" },
  { roll: "classes", src: "/images/gallery-vrschikasana-demo.jpg", color: "/images/gallery-vrschikasana-demo-color.jpg", w: 1238, h: 2000, alt: "Jayraj demonstrating Vrschikasana", caption: "Vrschikasana" },
  { roll: "classes", src: "/images/gallery-navasana-assist.jpg", color: "/images/gallery-navasana-assist-color.jpg", w: 2000, h: 1333, alt: "Jayraj assisting in Uttanpadasana", caption: "Uttanpadasana" },
  { roll: "classes", src: "/images/gallery-split-class.jpg", color: "/images/gallery-split-class-color.jpg", w: 1020, h: 1394, alt: "Jayraj demonstrating Hanumanasana", caption: "Hanumanasana" },
  { roll: "classes", src: "/images/gallery-handstand-assist.jpg", color: "/images/gallery-handstand-assist-color.jpg", w: 1500, h: 2000, alt: "Jayraj giving a handstand assist", caption: "Handstand Assist" },
  { roll: "classes", src: "/images/gallery-downdog-assist.jpg", color: "/images/gallery-downdog-assist-color.jpg", w: 2000, h: 1776, alt: "Jayraj assisting in Adho Mukha Svanasana", caption: "Adho Mukha Svanasana" },
  { roll: "classes", src: "/images/gallery-backbend-assist.jpg", color: "/images/gallery-backbend-assist-color.jpg", w: 2000, h: 1333, alt: "Jayraj assisting in Bhekasana", caption: "Bhekasana" },
  { roll: "classes", src: "/images/gallery-class-seated-wide.jpg", color: "/images/gallery-class-seated-wide-color.jpg", w: 2000, h: 1500, alt: "Jayraj teaching a group Hatha Yoga class", caption: "Hatha Yoga" },
  { roll: "classes", src: "/images/gallery-inversions-class.jpg", color: "/images/gallery-inversions-class-color.jpg", w: 1499, h: 2000, alt: "Jayraj giving a handstand demonstration", caption: "Handstand Demonstration" },
  { roll: "classes", src: "/images/gallery-group-brick-1881.jpg", color: "/images/gallery-group-brick-1881-color.jpg", w: 2000, h: 1500, alt: "Jayraj with his students after class" },
  { roll: "classes", src: "/images/gallery-arms-raised.jpg", color: "/images/gallery-arms-raised-color.jpg", w: 2000, h: 1333, alt: "Jayraj leading a class in Utkatasana", caption: "Utkatasana" },
  { roll: "classes", src: "/images/teachings-leading-the-room.jpg", w: 1800, h: 1200, alt: "Jayraj leading a class in Urdhva Prasarita", caption: "Urdhva Prasarita" },
  { roll: "classes", src: "/images/gallery-group-namaste.jpg", color: "/images/gallery-group-namaste-color.jpg", w: 1200, h: 1600, alt: "Jayraj with his students after class" },
  { roll: "classes", src: "/images/gallery-balcony-class.jpg", color: "/images/gallery-balcony-class-color.jpg", w: 2000, h: 1333, alt: "Jayraj teaching Parivrtta Parsvakonasana", caption: "Parivrtta Parsvakonasana" },
  { roll: "classes", src: "/images/gallery-handstand-assist-4.jpg", color: "/images/gallery-handstand-assist-4-color.jpg", w: 1500, h: 2000, alt: "Jayraj giving a handstand assist", caption: "Handstand Assist" },
  { roll: "classes", src: "/images/gallery-group-shala.jpg", color: "/images/gallery-group-shala-color.jpg", w: 2000, h: 1333, alt: "Jayraj with his students after class" },
];

export const photosIn = (roll: Roll) => gallery.filter((p) => p.roll === roll);
/** Position of a photo in the whole gallery (the full-screen viewer steps through every photo in order).
 *  Matched by file, since photos passed to client components arrive as copies. */
export const indexOf = (p: GalleryPhoto) => gallery.findIndex((x) => x.src === p.src);
