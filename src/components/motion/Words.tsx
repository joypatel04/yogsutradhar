import { Fragment } from "react";

/** Renders text as masked words so Motion can raise them one by one. */
export default function Words({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {/* Extra room right/left so italic overhangs (e.g. "the") aren't clipped by the mask */}
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] pr-[0.14em] -mr-[0.14em] pl-[0.04em] -ml-[0.04em] align-top">
            <span data-word className={`inline-block ${className ?? ""}`}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
