import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ScrollToTop } from "@/components/ScrollToTop";

const Index = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation activeSection="home" />
      <Hero />
      <ScrollToTop />
    </div>
  );
};

export default Index;
