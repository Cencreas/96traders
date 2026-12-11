import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Highlights from "./components/Highlights";
import About from "./components/About";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorEffects from "./components/effects/CursorEffects";
import BackToTop from "./components/effects/BackToTop";
import { initSmoothScroll } from "./lib/motion";
import { scrollToSection } from "./config";

function App() {
  useEffect(() => {
    const cleanup = initSmoothScroll();

    // Endereços como /#contact (ex.: vindos da página 404 ou de um link
    // partilhado): o browser tenta saltar antes de o React desenhar a página,
    // por isso fazemos o scroll nós, logo depois de a página aparecer.
    const sectionId = decodeURIComponent(window.location.hash.slice(1));
    if (!sectionId) return cleanup;
    const timer = window.setTimeout(() => scrollToSection(sectionId), 150);
    return () => {
      window.clearTimeout(timer);
      cleanup();
    };
  }, []);

  return (
    <div className="font-ubuntu text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <Highlights />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CursorEffects />
    </div>
  );
}

export default App;
