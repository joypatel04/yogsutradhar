import Hero from "@/components/sections/Hero";
import Practice from "@/components/sections/Practice";
import Teachings from "@/components/sections/Teachings";
import Closing from "@/components/sections/Closing";
import Motion from "@/components/motion/Motion";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Practice />
        <Teachings />
      </main>
      <Closing />
      {/* Last, so the animations start after this page has hydrated */}
      <Motion />
    </>
  );
}
