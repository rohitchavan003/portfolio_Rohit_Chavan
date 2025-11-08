import { Navigation } from "@/components/Navigation";
import { Experience } from "@/components/Experience";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ScrollToTop } from "@/components/ScrollToTop";

const ExperiencePage = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation activeSection="experience" />
      <Experience />
      <ScrollToTop />
    </div>
  );
};

export default ExperiencePage;
