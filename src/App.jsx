import { About } from "./components/About";
import { Contact, Footer, WhatsAppButton } from "./components/Contact";
import { Expertise, Research } from "./components/Expertise";
import { DisciplineRail, Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { FaqSection, Pricing, Process, Testimonials } from "./components/Services";
import { Skills } from "./components/Skills";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";
import { useSoftScroll } from "./hooks/useSoftScroll";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { toggleTheme } = useTheme();
  useRevealOnScroll();
  useSoftScroll();

  return (
    <>
      <div className="page">
        <Navbar onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <DisciplineRail />
          <About />
          <Expertise />
          <Research />
          <Projects />
          <Skills />
          <Testimonials />
          <Process />
          <Pricing />
          <FaqSection />
          <Contact />
        </main>
        <Footer />
      </div>
      <WhatsAppButton />
    </>
  );
}
