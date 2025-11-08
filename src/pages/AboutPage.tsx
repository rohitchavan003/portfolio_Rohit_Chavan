import { Navigation } from "@/components/Navigation";
import { About } from "@/components/About";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ScrollToTop } from "@/components/ScrollToTop";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation activeSection="about" />
      <About />
      <ScrollToTop />
    </div>
  );
};

export default AboutPage;
