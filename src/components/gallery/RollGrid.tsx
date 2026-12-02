import Image from "next/image";
import { indexOf, type GalleryPhoto } from "@/content/gallery";

// Editorial rhythm on a 12-column grid. Photos go in pairs; each pair gets a layout that suits
// its shapes (wide = landscape, tall = portrait), with the second photo dropped lower for an uneven edge.
// Works for any number of photos, so new ones fall into place without layout work.
const pairSlots: Record<string, [string, string]> = {
  "wide-tall": ["lg:col-span-8", "lg:col-span-4 lg:mt-32"],
  "tall-wide": ["lg:col-span-4", "lg:col-span-8 lg:mt-20"],
  "wide-wide": ["lg:col-span-7", "lg:col-span-5 lg:mt-40"],
  "tall-tall": ["lg:col-span-5 lg:col-start-2", "lg:col-span-4 lg:col-start-8 lg:mt-28"],
};
const isWide = (p: GalleryPhoto) => p.w > p.h;
function slotFor(photos: GalleryPhoto[], i: number) {
  const first = i - (i % 2);
  const a = photos[first];
  const b = photos[first + 1];
  if (!b) return isWide(a) ? "lg:col-span-10 lg:col-start-2" : "lg:col-span-6 lg:col-start-4";
  return pairSlots[`${isWide(a) ? "wide" : "tall"}-${isWide(b) ? "wide" : "tall"}`][i % 2];
}

/** One roll (Teaching, Workshops) as an uneven editorial spread; photos keep their own shape and drift a little. */
export default function RollGrid({ photos }: { photos: GalleryPhoto[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
      {photos.map((p, i) => {
        const wide = isWide(p);
        const slot = slotFor(photos, i);
        return (
          <figure key={p.src} className={`${wide ? "sm:col-span-2" : ""} ${slot}`}>
            <div data-parallax={i % 2 ? "28" : "12"} className="flex flex-col gap-3">
                <button
                  type="button"
                  data-open-photo={indexOf(p)}
                  aria-label={`Open photo${p.caption ? `: ${p.caption}` : ""}`}
                  className="group relative block w-full overflow-hidden bg-shadow"
                  style={{ aspectRatio: `${p.w} / ${p.h}` }}
                >
                  <div data-develop className="absolute inset-0">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 36vw, 50vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ objectPosition: p.position ?? "50% 50%" }}
                    />
                  </div>
                </button>
              {p.caption ? <figcaption className="label tracking-[0.12em] text-halide">{p.caption}</figcaption> : null}
            </div>
          </figure>
        );
      })}
    </div>
  );
}
