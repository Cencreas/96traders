import {
  ArrowRight,
  ShieldCheck,
  BadgeDollarSign,
  ClipboardCheck,
  MessageCircle,
  Ship,
  Plane,
} from "lucide-react";
import { scrollToSection } from "../config";
import Eyebrow from "./Eyebrow";
import Tilt from "./effects/Tilt";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Fornecedores fiáveis",
    text: "Seleccionados e avaliados antes de qualquer compra",
  },
  {
    icon: BadgeDollarSign,
    title: "Melhor custo-benefício",
    text: "Negociamos preços, prazos e condições de pagamento",
  },
  {
    icon: ClipboardCheck,
    title: "Controlo de qualidade",
    text: "O produto chega como foi encomendado",
  },
  {
    icon: MessageCircle,
    title: "Atendimento personalizado",
    text: "Acompanhamento próximo, também pelo WhatsApp",
  },
  {
    icon: Ship,
    title: "Transporte marítimo",
    text: "Ligação segura aos principais portos da China",
  },
  {
    icon: Plane,
    title: "Transporte aéreo",
    text: "Para cargas urgentes e produtos de alto valor",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-gradient-to-b from-white to-primary-light/50 scroll-mt-16 md:scroll-mt-20"
    >
      <div className="container mx-auto px-4 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16 items-center">
        <div>
          <Eyebrow>Porquê a The 96 Traders</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight">
            Mais do que Compras.
            <br />
            Fazemos Crescer o Seu Negócio.
          </h2>
          <p className="mt-5 text-gray-600 leading-relaxed">
           A The 96 Traders é especializada em aquisições internacionais, apoiando empresas
           e empreendedores na compra de produtos directamente dos fornecedores na China.
           Acompanhamos todo o processo, desde a identificação e avaliação de fornecedores
           até à negociação, coordenação das encomendas e controlo de qualidade.
          </p>
          <button
            onClick={() => scrollToSection("process")}
            className="mt-8 inline-flex items-center gap-2 bg-primary text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
          >
            Como Funciona
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <Tilt
              key={title}
              max={10}
              spotlight="rgba(255, 107, 53, 0.22)"
              className="rounded-2xl bg-white/80 border border-white p-4 sm:p-5 shadow-sm hover:shadow-lg hover:border-secondary/30 transition-[border-color,box-shadow] duration-300"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary-light text-secondary-dark mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">
                {text}
              </p>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
