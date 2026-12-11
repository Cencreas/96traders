import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label";

// Só em ecrãs de computador (≥1024px) com rato/trackpad
const DESKTOP_POINTER = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

// Cursor personalizado (ponto + anel que o segue com atraso)
// e "spotlight": um brilho suave por baixo do cursor.
// Desaparece em telemóveis/tablets, em janelas estreitas e ao tocar no ecrã.
const CursorEffects = () => {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_POINTER);
    const reduced = window.matchMedia(REDUCED_MOTION);
    const update = () => setEnabled(desktop.matches && !reduced.matches);

    // Portáteis com ecrã táctil: ao tocar some; ao voltar a usar o rato, volta
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.pointerType === "pen") setEnabled(false);
      else if (e.pointerType === "mouse") update();
    };

    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const spot = spotRef.current;
    if (!dot || !ring || !spot) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let frame = 0;

    const setVisible = (v: boolean) => {
      visible = v;
      const opacity = v ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
      spot.style.opacity = opacity;
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        setVisible(true);
      }
      const target = e.target as Element | null;
      ring.classList.toggle("is-hover", !!target?.closest(INTERACTIVE));
    };

    // Dentro do mapa (iframe) o browser mostra o cursor normal
    const onOver = (e: PointerEvent) => {
      if ((e.target as Element | null)?.tagName === "IFRAME") setVisible(false);
    };
    const onLeave = () => setVisible(false);
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      spot.style.setProperty("--x", `${mouseX}px`);
      spot.style.setProperty("--y", `${mouseY}px`);
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={spotRef} className="cursor-spotlight" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
};

export default CursorEffects;
