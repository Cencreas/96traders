import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV_ITEMS, scrollToSection } from "../config";
import Magnetic from "./effects/Magnetic";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const go = (id: string) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
        isScrolled ? "shadow-md" : ""
      }`}
    >
      <nav className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-6">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2 shrink-0"
          aria-label="The 96 Traders — voltar ao início"
        >
          <img src="/LOGO4.1.png" alt="" width={72} height={54} className="h-9 md:h-10 w-auto" />
          <span className="text-xl md:text-2xl font-bold font-playfair text-primary">
            The 96 Traders
          </span>
        </button>

        {/* Menu desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="text-sm font-medium text-ink/80 hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:block">
          <Magnetic>
            <button
              onClick={() => go("contact")}
              className="inline-flex items-center gap-2 bg-primary text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-primary-dark transition-colors"
            >
              Pedir Orçamento
              <ArrowRight size={16} />
            </button>
          </Magnetic>
        </div>

        {/* Botão do menu no telemóvel */}
        <button
          className="lg:hidden text-primary p-2 -mr-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menu telemóvel */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <div className="container mx-auto px-4 py-4 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="py-3 text-left font-medium text-ink hover:text-primary transition-colors border-b border-gray-100 last:border-0"
              >
                {item.label}
              </button>
            ))}
            <Magnetic className="mt-4 w-full">
              <button
                onClick={() => go("contact")}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-full"
              >
                Pedir Orçamento
                <ArrowRight size={18} />
              </button>
            </Magnetic>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
