import React from "react";
import { Search, Handshake, BadgeDollarSign } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Search size={48} />,
      title: "Pesquisa e Seleção de Fornecedores",
      description:
        "Identificamos, avaliamos e selecionamos fabricantes e fornecedores confiáveis na China, garantindo qualidade, credibilidade e as melhores oportunidades para o seu negócio.",
    },
    {
      icon: <Handshake size={48} />,
      title: "Consultoria de Aquisições",
      description:
        "Gerimos todo o processo de aquisição de forma estratégica, desde a definição das necessidades até à negociação, acompanhamento da encomenda e coordenação de todas as etapas para uma compra segura e eficiente.",
    },
    {
      icon: <BadgeDollarSign size={48} />,
      title: "Negociação Estratégica",
      description:
        "Representamos os interesses da sua empresa junto aos fornecedores, negociando melhores preços, prazos, condições de pagamento e acordos comerciais que agregam valor ao seu investimento.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-playfair font-bold text-primary mb-4">
            Soluções de Procurement
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Oferecemos soluções de Consultoria de Aquisições, 
            conectando a sua empresa aos melhores fornecedores da
            China e gerindo cada etapa do processo com estratégia, segurança e
            eficiência.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 p-8 rounded-lg text-center hover:bg-primary hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="inline-block mb-6 text-primary group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>

              <h3 className="text-xl font-semibold mb-4 group-hover:text-white transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-600 group-hover:text-white transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
