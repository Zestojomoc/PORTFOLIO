import Hero from "@/sections/Hero";
import TechStack from "@/sections/TechStack";
import Projects from "@/sections/Projects";
import Certifications from "@/sections/Certifications";
import OutsideTheIDE from "@/sections/OutsideTheIDE";
import Connect from "@/sections/Connect";

export default function Home() {
  return (
    <div className="relative flex flex-col w-full bg-black [&>section]:scroll-mt-20">
      <Hero />
      <Projects />
      <Certifications />
      <TechStack />
      <OutsideTheIDE />
      <Connect />
    </div>
  );
}
