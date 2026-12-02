import Link from "next/link";
import Nav from "@/components/Nav";
import Motion from "@/components/motion/Motion";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col px-6 py-8 lg:px-14 lg:py-10">
      <Nav />
      <main className="flex flex-1 flex-col justify-center gap-8">
        <p className="label text-halide">404 — Not found</p>
        <h1 className="display text-[64px] leading-[0.92] sm:text-[104px] lg:text-[132px] lg:leading-[116px]">
          This page is <span className="italic text-halide">still developing.</span>
        </h1>
        <Link href="/" className="link-underline w-fit font-mono text-[13px] uppercase tracking-[0.12em]">
          Back to the home page →
        </Link>
      </main>
      <Motion />
    </div>
  );
}
