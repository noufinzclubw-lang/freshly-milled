"use client";
import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Lenis driven by the GSAP ticker. Not loaded for reduced motion or data-saver. */
export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null), path = usePathname();
  useEffect(() => {
    if (!document.documentElement.classList.contains("film")) return;
    let off = () => {}, dead = false;
    void Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(([L, { gsap }, { ScrollTrigger }]) => {
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const l = (lenis.current = new L.default({ lerp: 0.11 }));
      const tick = (t: number) => l.raf(t * 1000);
      l.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      off = () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
    });
    return () => { dead = true; off(); };
  }, []);
  // Drop leftover momentum after navigation so the new page keeps its own position.
  useEffect(() => { const l = lenis.current; if (l) { l.resize(); l.scrollTo(window.scrollY, { immediate: true, force: true }); } }, [path]);
  return null;
}
