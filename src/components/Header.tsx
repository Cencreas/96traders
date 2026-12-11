import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV_ITEMS, scrollToSection } from "../config";
import Magnetic from "./effects/Magnetic";

// Altura do header compacto (h-16 = 64px). As secções usam scroll-mt-16 para
// ficarem logo abaixo dele quando se navega pelo menu.
const COMPACT_HEADER = 64;

/** Secção do menu que está a ser vista neste momento. */
const getActiveSection = (): string => {
  // No fim da página a última secção pode não chegar ao topo: força "contact".
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) return NAV_ITEMS[NAV_ITEMS.length - 1].id;

  // Linha de referência um pouco abaixo do header.
  const line = COMPACT_HEADER + window.innerHeight * 0.3;
  let active = NAV_ITEMS[0].id;
  for (const item of NAV_ITEMS) {
    const el = document.getElementById(item.id);
    if (el && el.getBoundingClientRect().top <= line) active = item.id;
  }
  return active;
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 20);
      setActiveId(getActiveSection());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Fecha o menu do telemóvel com a tecla Esc
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const go = (id: string) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur transition-[background-color,box-shadow] duration-300 ${
        isScrolled || isMenuOpen ? "bg-white/90 shadow-md" : "bg-white/95"
      }`}
    >
      <nav
        aria-label="Navegação principal"
        className={`container mx-auto px-4 flex items-center justify-between gap-6 transition-[height] duration-300 ${
          isScrolled ? "h-16" : "h-16 md:h-20"
        }`}
      >
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2 shrink-0"
          aria-label="The 96 Traders — voltar ao início"
        >
          <img
            src="/LOGO4.1.png"
            alt=""
            width={72}
            height={54}
            className={`w-auto transition-[height] duration-300 ${isScrolled ? "h-8 md:h-9" : "h-9 md:h-10"}`}
          />
          <span
            className={`font-bold font-playfair text-primary transition-[font-size] duration-300 ${
              isScrolled ? "text-xl" : "text-xl md:text-2xl"
            }`}
          >
            The 96 Traders
          </span>
        </button>

        {/* Menu desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`group relative py-1 text-sm font-medium transition-colors ${
                  isActive ? "text-primary" : "text-ink/80 hover:text-primary"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-secondary origin-left transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                  }`}
                />
              </button>
            );
          })}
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
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menu telemóvel */}
      {isMenuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <div className="container mx-auto px-4 py-4 flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center gap-3 py-3 text-left font-medium transition-colors border-b border-gray-100 last:border-0 ${
                    isActive ? "text-primary" : "text-ink hover:text-primary"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-5 w-1 rounded-full transition-colors ${
                      isActive ? "bg-secondary" : "bg-transparent"
                    }`}
                  />
                  {item.label}
                </button>
              );
            })}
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
