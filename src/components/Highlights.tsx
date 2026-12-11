import { Ship, Plane, Handshake } from "lucide-react";
import Tilt from "./effects/Tilt";

// Faixa escura com destaques. Quando houver números reais
// (ex.: encomendas entregues, clientes), podem substituir estes itens.
const ITEMS = [
  { icon: Handshake, title: "Ponta a ponta", text: "Da pesquisa à entrega" },
  { icon: Ship, title: "Via marítima", text: "Para grandes volumes" },
  { icon: Plane, title: "Via aérea", text: "Para cargas urgentes" },
];

const Highlights = () => {
  return (
    <section className="container mx-auto px-4">
      <Tilt
        max={4}
        className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary-deep via-primary-dark to-primary px-8 py-10 md:px-12 shadow-lg hover:shadow-2xl"
      >
        <div className="grid gap-8 md:grid-cols-[1.2fr_repeat(3,1fr)] md:items-center">
          <h2 className="text-2xl font-bold text-white leading-snug">
            Da China para Moçambique, com quem conhece o caminho
          </h2>
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-center gap-4 md:border-l md:border-white/15 md:pl-8"
            >
              <Icon size={30} className="text-secondary shrink-0" />
              <div>
                <div className="text-xl font-bold text-white">{title}</div>
                <div className="text-sm text-white/70">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </Tilt>
    </section>
  );
};

export default Highlights;
