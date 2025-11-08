import { Navigation } from "@/components/Navigation";
import { Contact } from "@/components/Contact";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ScrollToTop } from "@/components/ScrollToTop";

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Navigation activeSection="contact" />
      <Contact />
      <ScrollToTop />
    </div>
  );
};

export default ContactPage;
