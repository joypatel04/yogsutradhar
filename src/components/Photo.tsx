import Image from "next/image";

/** A darkroom "plate": photo that develops in, with an asana caption. */
export default function Photo({
  src,
  alt,
  caption,
  className = "",
  frameClassName = "",
  position = "50% 50%",
  sizes,
  captionClassName = "text-halide",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  frameClassName?: string;
  position?: string;
  sizes: string;
  captionClassName?: string;
}) {
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <div className={`relative overflow-clip ${frameClassName}`}>
        <div data-develop className="absolute inset-0">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
        </div>
      </div>
      {caption ? <figcaption className={`label tracking-[0.12em] ${captionClassName}`}>{caption}</figcaption> : null}
    </figure>
  );
}
