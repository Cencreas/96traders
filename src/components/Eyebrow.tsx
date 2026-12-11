type EyebrowProps = {
  children: string;
  light?: boolean;
};

// Pequeno título acima das secções ("OS NOSSOS SERVIÇOS ——")
const Eyebrow = ({ children, light = false }: EyebrowProps) => (
  <div
    className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] mb-4 ${
      light ? "text-secondary" : "text-secondary-dark"
    }`}
  >
    <span>{children}</span>
    <span className="h-px w-12 bg-secondary" aria-hidden="true" />
  </div>
);

export default Eyebrow;
