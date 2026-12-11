import Lenis from "lenis";

// Os efeitos de rato (cursor, spotlight, tilt, magnetic) só fazem sentido
// com rato/trackpad. Em ecrãs tácteis, ou com "reduzir movimento" activo
// no sistema, ficam desligados.
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const canUsePointerEffects = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !prefersReducedMotion();

// ---- Smooth scrolling (Lenis) ----

let lenis: Lenis | null = null;

export const initSmoothScroll = () => {
  if (prefersReducedMotion()) return () => {};
  lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
};

// O espaço do cabeçalho fixo vem do scroll-margin de cada secção
// (scroll-mt-16 md:scroll-mt-20), que tanto a Lenis como o scroll nativo respeitam.
export const scrollToTarget = (target: HTMLElement | number) => {
  if (lenis) {
    lenis.scrollTo(target);
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
};
