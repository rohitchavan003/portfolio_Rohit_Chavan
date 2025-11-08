import { Navigation } from "@/components/Navigation";
import { Skills } from "@/components/Skills";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ScrollToTop } from "@/components/ScrollToTop";

const SkillsPage = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation activeSection="skills" />
      <Skills />
      <ScrollToTop />
    </div>
  );
};

export default SkillsPage;
