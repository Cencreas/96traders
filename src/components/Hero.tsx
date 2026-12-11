import { ArrowRight, ShieldCheck, ClipboardCheck, Ship } from "lucide-react";
import { CONTACT, scrollToSection } from "../config";
import Eyebrow from "./Eyebrow";
import Magnetic from "./effects/Magnetic";
import Tilt from "./effects/Tilt";

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: "Fornecedores fiáveis" },
  { icon: ClipboardCheck, label: "Controlo de qualidade" },
  { icon: Ship, label: "Transporte marítimo e aéreo" },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-primary-light/70 to-white pt-16 md:pt-20"
    >
      {/* Imagem com corte diagonal (desktop) */}
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[50%] [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]"
        aria-hidden="true"
      >
        {/* A imagem é ligeiramente maior (scale-110) para os cantos
            nunca ficarem à vista quando o tilt a inclina */}
        <Tilt max={5} className="h-full w-full">
          <img
            src="/images/navio-mar.webp"
            width={1600}
            height={1067}
            decoding="async"
            alt=""
            className="h-full w-full object-cover object-[40%_50%] scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/30 to-transparent" />
        </Tilt>
      </div>

      {/* pointer-events-none deixa o rato chegar à imagem por trás;
          a coluna de texto volta a receber cliques */}
      <div className="relative container mx-auto px-4 pointer-events-none">
        <div className="lg:w-[47%] xl:w-[45%] py-14 md:py-20 lg:py-28 pointer-events-auto">
          <div className="animate-fade-in">
            <Eyebrow>Consultoria de Aquisições</Eyebrow>
            <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold leading-[1.1] text-ink">
              Ligamos o seu negócio aos{" "}
              <span className="text-primary">melhores fornecedores</span> da
              China
            </h1>
          </div>

          <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed animate-fade-in-delay">
            Soluções rápidas e eficientes de aquisições: encontramos, negociamos
            e acompanhamos a sua compra até o produto chegar a Moçambique.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-delay-2">
            <Magnetic>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 bg-primary text-white font-bold px-7 py-3.5 rounded-full hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
              >
                Pedir Orçamento
                <ArrowRight size={18} />
              </button>
            </Magnetic>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-ink font-bold px-7 py-3.5 rounded-full border border-gray-200 hover:border-primary hover:text-primary transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon size={18} className="text-secondary" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Cartão flutuante (desktop) */}
      <div className="hidden lg:block absolute top-28 right-8 xl:right-16">
        <Tilt max={12} className="bg-white/95 backdrop-blur rounded-2xl shadow-xl px-5 py-4">
          <Ship size={22} className="text-secondary mb-2" />
          <div className="text-lg font-bold text-ink leading-tight">
            China → Moçambique
          </div>
          <div className="text-xs text-gray-500 mt-1">Da fábrica até si</div>
        </Tilt>
      </div>

      {/* Imagem (telemóvel e tablet) */}
      <div className="lg:hidden container mx-auto px-4 pb-12">
        <Tilt max={6} className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src="/images/navio-mar.webp"
            width={1600}
            height={1067}
            decoding="async"
            alt="Navio porta-contentores em alto mar"
            className="w-full h-56 sm:h-72 object-cover object-left"
          />
        </Tilt>
      </div>
    </section>
  );
};

export default Hero;
