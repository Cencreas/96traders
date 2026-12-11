import { ArrowRight, MapPin } from "lucide-react";
import { scrollToSection } from "../config";
import Eyebrow from "./Eyebrow";
import Tilt from "./effects/Tilt";

const STEPS = [
  { title: "Pedido", text: "Diz-nos o que precisa e em que quantidade" },
  { title: "Pesquisa e selecção", text: "Encontramos e avaliamos fornecedores" },
  { title: "Negociação e encomenda", text: "Fechamos as melhores condições" },
  { title: "Controlo de qualidade", text: "Verificamos antes do envio" },
  { title: "Envio e entrega", text: "Por via marítima ou aérea até si" },
];

// Rota estilizada China → Moçambique (não é um mapa à escala)
const RouteGraphic = () => (
  <svg
    viewBox="0 0 400 260"
    className="w-full max-w-md h-auto"
    aria-hidden="true"
  >
    <defs>
      <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="1.2" fill="white" fillOpacity="0.12" />
      </pattern>
    </defs>
    <rect width="400" height="260" fill="url(#dots)" rx="16" />
    <path
      d="M318 62 C 270 110, 200 120, 150 200"
      fill="none"
      stroke="#FF6B35"
      strokeWidth="2.5"
      strokeDasharray="6 7"
      strokeLinecap="round"
    />
    <circle cx="318" cy="62" r="18" fill="#FF6B35" fillOpacity="0.2" />
    <circle cx="318" cy="62" r="7" fill="#FF6B35" />
    <circle cx="150" cy="200" r="18" fill="#FF6B35" fillOpacity="0.2" />
    <circle cx="150" cy="200" r="7" fill="#FF6B35" />
    <text x="318" y="30" textAnchor="middle" fill="white" fontSize="16" fontWeight="700">
      China
    </text>
    <text x="150" y="240" textAnchor="middle" fill="white" fontSize="16" fontWeight="700">
      Moçambique
    </text>
  </svg>
);

const Process = () => {
  return (
    <section id="process" className="py-20 md:py-28 scroll-mt-16 md:scroll-mt-20">
      <div className="container mx-auto px-4">
        <Tilt
          max={3}
          className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary-deep via-primary-dark to-primary p-8 md:p-12 lg:p-14 shadow-lg hover:shadow-2xl"
        >
          <div className="grid lg:grid-cols-[1fr_1fr_1fr] gap-10 items-center">
            <div>
              <Eyebrow light>Como Funciona</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                Da Fábrica na China até Si
              </h2>
              <p className="mt-5 text-white/75 leading-relaxed">
                Um processo simples e transparente. Acompanhamos cada etapa para
                que a sua compra seja segura e eficiente.
              </p>
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-8 inline-flex items-center gap-2 bg-white text-primary-dark text-sm font-bold px-6 py-3 rounded-full hover:bg-secondary-light transition-colors"
              >
                Começar Agora
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="hidden lg:flex justify-center">
              <RouteGraphic />
            </div>

            <ol className="space-y-3">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <Tilt
                    max={6}
                    className="flex items-start gap-4 rounded-xl bg-white/10 border border-white/10 px-4 py-3 backdrop-blur hover:bg-white/15"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-ink text-sm font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-bold text-white text-sm">{step.title}</div>
                      <div className="text-xs text-white/70">{step.text}</div>
                    </div>
                  </Tilt>
                </li>
              ))}
              <li className="flex items-center gap-2 pt-1 text-xs text-white/60">
                <MapPin size={14} className="text-secondary" />
                Escritório em Maputo, Moçambique
              </li>
            </ol>
          </div>
        </Tilt>
      </div>
    </section>
  );
};

export default Process;
