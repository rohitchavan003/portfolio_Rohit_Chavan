import { Navigation } from "@/components/Navigation";
import { Projects } from "@/components/Projects";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ScrollToTop } from "@/components/ScrollToTop";

const ProjectsPage = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation activeSection="projects" />
      <Projects />
      <ScrollToTop />
    </div>
  );
};

export default ProjectsPage;
