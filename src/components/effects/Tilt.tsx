import { useRef, type ReactNode, type MouseEvent } from "react";
import { canUsePointerEffects } from "../../lib/motion";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** Inclinação máxima em graus */
  max?: number;
  /** Reflexo de luz que segue o cursor */
  glare?: boolean;
  /**
   * Cor de um brilho (spotlight) que segue o cursor dentro do cartão,
   * por baixo do texto. Só para cartões de fundo liso (ex.: bg-white),
   * porque usa o background-image do próprio cartão.
   */
  spotlight?: string;
};

// Cartão que inclina em 3D na direcção do cursor.
const Tilt = ({ children, className = "", max = 8, glare = true, spotlight }: TiltProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || !canUsePointerEffects()) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0 → 1
    const py = (e.clientY - r.top) / r.height; // 0 → 1
    const rotateY = (px - 0.5) * 2 * max;
    const rotateX = (0.5 - py) * 2 * max;
    card.style.transition = "transform 0.1s ease-out";
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    if (spotlight) {
      card.style.backgroundImage = `radial-gradient(240px circle at ${px * 100}% ${py * 100}%, ${spotlight}, transparent 70%)`;
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.35), transparent 60%)`;
    }
  };

  const reset = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
    card.style.transform = "";
    if (spotlight) card.style.backgroundImage = "";
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`relative will-change-transform [transform-style:preserve-3d] ${className}`}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 mix-blend-soft-light"
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default Tilt;
