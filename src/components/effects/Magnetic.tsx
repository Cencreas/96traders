import { useRef, type ReactNode, type MouseEvent } from "react";
import { canUsePointerEffects } from "../../lib/motion";

type MagneticProps = {
  children: ReactNode;
  /** Quanto o botão segue o rato (0 = nada, 1 = acompanha totalmente) */
  strength?: number;
  className?: string;
};

// Faz o botão "puxar" ligeiramente na direcção do cursor.
// A zona sensível (padding negativo) é um pouco maior do que o botão.
const Magnetic = ({ children, strength = 0.25, className = "" }: MagneticProps) => {
  const zoneRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  const handleMove = (e: MouseEvent<HTMLSpanElement>) => {
    const zone = zoneRef.current;
    const inner = innerRef.current;
    if (!zone || !inner || !canUsePointerEffects()) return;
    const r = zone.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    inner.style.transition = "transform 0.15s ease-out";
    inner.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const reset = () => {
    const inner = innerRef.current;
    if (!inner) return;
    inner.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
    inner.style.transform = "";
  };

  return (
    <span
      ref={zoneRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`inline-block -m-3 p-3 ${className}`}
    >
      <span ref={innerRef} className="block will-change-transform">
        {children}
      </span>
    </span>
  );
};

export default Magnetic;
