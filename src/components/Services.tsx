import {
  ArrowRight,
  Search,
  Handshake,
  BadgeDollarSign,
  ClipboardCheck,
  PackageCheck,
} from "lucide-react";
import { scrollToSection } from "../config";
import Eyebrow from "./Eyebrow";
import Magnetic from "./effects/Magnetic";
import Tilt from "./effects/Tilt";

const FEATURED = [
  {
    image: "/images/contentores.webp",
    alt: "Contentores empilhados num porto",
    title: "Aquisição Directa na China",
    text: "Adquira produtos directamente dos melhores fabricantes e fornecedores chineses, com o nosso apoio em cada etapa.",
  },
  {
    image: "/images/navio-porto.webp",
    alt: "Navio porta-contentores atracado num porto",
    title: "Transporte Marítimo e Aéreo",
    text: "Através dos nossos agentes parceiros: marítimo para grandes volumes, aéreo para cargas urgentes e de alto valor.",
  },
];

const SERVICES = [
  {
    icon: Search,
    title: "Pesquisa de Fornecedores",
    text: "Identificamos, avaliamos e seleccionamos fabricantes fiáveis.",
  },
  {
    icon: Handshake,
    title: "Consultoria de Aquisições",
    text: "Gerimos todo o processo de compra de forma estratégica.",
  },
  {
    icon: BadgeDollarSign,
    title: "Negociação Estratégica",
    text: "Melhores preços, prazos e condições de pagamento.",
  },
  {
    icon: ClipboardCheck,
    title: "Controlo de Qualidade",
    text: "Verificamos que o produto corresponde ao que encomendou.",
  },
  {
    icon: PackageCheck,
    title: "Acompanhamento da Encomenda",
    text: "Coordenamos cada etapa até o produto chegar a si.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-white scroll-mt-16 md:scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-14 items-start">
          <div className="lg:pt-6">
            <Eyebrow>Os Nossos Serviços</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight">
              Soluções de Procurement à Medida do Seu Negócio
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed">
              Ligamos a sua empresa aos melhores fornecedores da China e gerimos
              cada etapa do processo com estratégia, segurança e eficiência.
            </p>
            <Magnetic className="mt-8">
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 bg-primary text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
              >
                Pedir Orçamento
                <ArrowRight size={16} />
              </button>
            </Magnetic>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {FEATURED.map((card) => (
              <Tilt
                key={card.title}
                max={6}
                spotlight="rgba(255, 107, 53, 0.22)"
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-secondary/30 transition-[border-color,box-shadow] duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={card.image}
                    width={900}
                    height={600}
                    decoding="async"
                    alt={card.alt}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </Tilt>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <Tilt
              key={title}
              max={10}
              spotlight="rgba(255, 107, 53, 0.22)"
              className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-6 hover:border-secondary/30 hover:shadow-lg transition-[border-color,box-shadow] duration-300"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-light text-secondary-dark mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-ink text-[15px]">{title}</h3>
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

export default Services;
