"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Révélation au scroll, pour tout élément marqué data-reveal :
// - il apparaît quand il entre par le bas de l’écran (scroll vers le bas) ;
// - il disparaît quand il ressort par le bas (scroll vers le haut) ;
// - il reste visible s’il sort par le haut, pour éviter une ré-animation à contresens.
// Dans un conteneur data-reveal-stagger, les enfants révélés s’enchaînent.
// Sans JavaScript ou avec « réduire les animations », tout reste simplement visible.
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const viewport = window.innerHeight;

    elements.forEach((element) => {
      const group = element.parentElement?.closest<HTMLElement>("[data-reveal-stagger]");
      if (group) {
        const siblings = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]"));
        element.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(element), 6) * 70}ms`);
      }
      // Ce qui est déjà à l’écran au chargement est visible tout de suite, sans transition.
      const rect = element.getBoundingClientRect();
      element.dataset.revealState = rect.top < viewport * 0.92 ? "in" : "below";
    });
    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          if (entry.isIntersecting) element.dataset.revealState = "in";
          else if (entry.boundingClientRect.top > 0) element.dataset.revealState = "below";
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
