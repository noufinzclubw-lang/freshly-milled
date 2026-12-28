"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Landscape from "./Landscape";

const PANELS = [
  { t: "Choose", d: "It starts with whole ingredients you can recognise: turmeric fingers, coriander seeds, dried chillies.", img: "/img/cat-spice-powders.jpg", alt: "Dried turmeric fingers" },
  { t: "Mill", d: "Then the milling. Whole spice becomes powder, and the aroma opens up.", img: "/img/millstone.jpg", alt: "An old millstone grinding flour" },
  { t: "Pack", d: "Powders, puttu podi and flours are packed, ready to go home to your kitchen.", img: "/img/chicken-masala.jpg", alt: "Spoons filled with ground spices" },
];

export default function Process() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("film")) return;
    let dead = false, revert = () => {};
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const c = gsap.context(() => {
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } })
          .to(".process-track", { xPercent: -66.6667 }, 0).fromTo(".process-stage", { "--p": 0.15 }, { "--p": 1 }, 0);
      }, el);
      revert = () => c.revert();
    });
    return () => { dead = true; revert(); };
  }, []);
  return (
    <section id="process" ref={root} aria-labelledby="process-h" className="process scroll-mt-0 bg-olive-900 text-cream-100">
      <div className="process-stage relative">
        <Landscape draw="scrub" ground="#3C3C18" className="absolute bottom-0 h-1/2 text-olive-500" />
        <h2 id="process-h" className="sr-only">Choose, mill, pack</h2>
        <ol className="process-track relative">
          {PANELS.map((p, i) => (
            <li key={p.t} className="wrap grid content-center items-center gap-8 py-16 md:grid-cols-[1fr_1.1fr] md:gap-16 md:pt-28">
              <div className={i % 2 ? "md:order-2" : ""}>
                <h3 className="text-hero">{p.t}</h3>
                <p className="mt-5 max-w-[36ch] text-lg">{p.d}</p>
                {i === 2 && <Link href="/our-mill" className="btn mt-7 hover:bg-cream-100 hover:text-olive-950">See how we work</Link>}
              </div>
              <div className="relative h-[34vh] overflow-hidden rounded-sm md:h-[58vh]"><Image src={p.img} alt={p.alt} fill sizes="(width < 48rem) 90vw, 50vw" className="object-cover" /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
