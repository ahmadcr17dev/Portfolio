import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { WhatsAppButton } from "./components/layout/WhatsAppButton";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { DisciplineRail } from "./components/sections/DisciplineRail";
import { Expertise } from "./components/sections/Expertise";
import { Faq } from "./components/sections/Faq";
import { Hero } from "./components/sections/Hero";
import { Pricing } from "./components/sections/Pricing";
import { Process } from "./components/sections/Process";
import { Projects } from "./components/sections/Projects";
import { Research } from "./components/sections/Research";
import { Skills } from "./components/sections/Skills";
import { Testimonials } from "./components/sections/Testimonials";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";
import { useSoftScroll } from "./hooks/useSoftScroll";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { toggleTheme } = useTheme();
  useRevealOnScroll();
  useSoftScroll();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="page">
        <Navbar onToggleTheme={toggleTheme} />
        <main id="main">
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
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
      <WhatsAppButton />
    </>
  );
}
