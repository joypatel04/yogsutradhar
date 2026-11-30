import Hero from "@/components/sections/Hero";
import Practice from "@/components/sections/Practice";
import AboutTeaser from "@/components/sections/AboutTeaser";
import Teachings from "@/components/sections/Teachings";
import WeeklySchedule from "@/components/sections/WeeklySchedule";
import Closing from "@/components/sections/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Practice />
        <AboutTeaser />
        <Teachings />
        <WeeklySchedule />
      </main>
      <Closing />
    </>
  );
}
