"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { lines, site } from "@/data/site";
import Landscape from "./Landscape";

const SETS = { d: 180, m: 90 };
const src = (set: "d" | "m", i: number) => `/hero/${set}/${String(i + 1).padStart(3, "0")}.webp`;

/** First every 8th frame, then the gaps, so there is always a close frame to draw. */
const loadOrder = (n: number) => { const out = new Set<number>(); for (const s of [8, 4, 2, 1]) for (let i = 0; i < n; i += s) out.add(i); return [...out]; };

const Actions = () => (
  <div className="mt-8 flex flex-wrap gap-3">
    <Link href="/shop" className="btn border-cream-100 bg-cream-100 text-olive-950 hover:bg-cream-200">Shop the range</Link>
    <Link href="/bulk-orders" className="btn hover:bg-cream-100 hover:text-olive-950">Order in bulk</Link>
  </div>
);
const Pouches = () => !site.heroPouches.length ? null : (
  <div className="pointer-events-none absolute right-[4vw] bottom-0 flex h-[46%] items-end gap-[2vw] md:h-[70%]">
    {site.heroPouches.map((p) => <Image key={p.src} {...p} alt={p.alt} className="pouch h-full w-auto object-contain object-bottom drop-shadow-[0_24px_18px_rgb(0_0_0/0.55)]" />)}
  </div>
);
const beat = "beat wrap flex flex-col justify-end pb-[8vh] md:justify-center md:pb-0";

export default function Hero() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, cv = canvas.current, ctx = cv?.getContext("2d", { alpha: false });
    if (!el || !cv || !ctx || !document.documentElement.classList.contains("film")) return;
    let dead = false, revert = () => {}, drawn = -1, want = 0;
    const set = matchMedia("(orientation: portrait)").matches ? "m" : "d", n = SETS[set];
    const frames: (HTMLImageElement | undefined)[] = new Array(n);

    const nearest = () => { for (let k = 0; k < n; k++) { if (frames[want - k]) return want - k; if (frames[want + k]) return want + k; } return -1; };
    const draw = (force = false) => {
      const i = nearest();
      if (i < 0 || (i === drawn && !force)) return;
      const im = frames[i]!, s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight);
      ctx.drawImage(im, (cv.width - im.naturalWidth * s) / 2, (cv.height - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s);
      drawn = i;
    };
    const size = () => {
      const r = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * r), h = Math.round(cv.clientHeight * r);
      if (w !== cv.width || h !== cv.height) { cv.width = w; cv.height = h; draw(true); }
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    const order = loadOrder(n);
    const worker = async () => {
      while (!dead && order.length) {
        const i = order.shift()!, im = new window.Image();
        im.src = src(set, i);
        try { await im.decode(); if (dead) return; frames[i] = im; draw(); } catch { /* the nearest loaded frame is used instead */ }
      }
    };
    const start = () => { for (let k = 0; k < 6; k++) void worker(); };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const c = gsap.context(() => {
        const f = { i: 0 };
        // Timeline runs 0 to 100, so positions read as scroll percentages. The stage is held by CSS sticky (no pin spacer, so anchors stay exact).
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } });
        tl.to(f, { i: n - 1, duration: 100, ease: "none", onUpdate: () => { want = Math.round(f.i); draw(); } }, 0);
        const cues: [string, number, number][] = [[".b1", -1, 18], [".b2", 22, 40], [".b3", 45, 63], [".b4", 67, 78], [".b5", 83, 101]];
        for (const [q, from, to] of cues) {
          if (from > 0) tl.fromTo(q, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 4 }, from);
          if (to < 100) tl.to(q, { autoAlpha: 0, y: -40, duration: 3, ease: "power2.in" }, to - 3);
        }
        tl.fromTo(".settle", { autoAlpha: 0 }, { autoAlpha: 1, duration: 8, ease: "none" }, 77);
        tl.fromTo(".settle", { "--p": 0 }, { "--p": 1, duration: 18, ease: "none" }, 80);
        if (el.querySelector(".b5 .pouch")) tl.fromTo(".b5 .pouch", { yPercent: 110 }, { yPercent: 0, duration: 10, stagger: 2 }, 82);
      }, el);
      revert = () => c.revert();
    });
    return () => { dead = true; window.removeEventListener("load", start); ro.disconnect(); revert(); };
  }, []);

  return (
    <section ref={root} data-hero aria-label="Chosen whole, milled fresh" className="hero-film relative bg-olive-950 text-cream-100">
      <div className="hero-stage flex">
        <picture>
          <source media="(orientation: portrait)" srcSet={src("m", 0)} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src("d", 0)} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        </picture>
        <canvas ref={canvas} aria-hidden="true" className="film-only absolute inset-0 size-full" />
        <div className="hero-shade absolute inset-0" />
        <div className="settle film-only invisible absolute inset-0 bg-olive-950/85" aria-hidden="true"><Landscape draw="scrub" ground="#1E1F0D" className="absolute bottom-0 h-1/2 text-olive-500 md:h-3/5" /></div>

        <div className={`b1 ${beat} relative`}>
          <h1 className="max-w-[11ch] text-hero">Chosen whole. Milled fresh.</h1>
          <p className="mt-6 max-w-[34ch] text-lg text-cream-200">Spices, flours and pantry staples from Pala, Kerala.</p>
          <Actions />
        </div>
        <div className="film-only"><div className={`b2 beat-later ${beat}`}><p className="max-w-[9ch] font-display text-hero">First, we choose.</p></div></div>
        <div className="film-only"><div className={`b3 beat-later ${beat}`}><p className="max-w-[9ch] font-display text-hero">Then, we mill.</p></div></div>
        <div className="film-only"><div className={`b4 beat-later ${beat}`}><p lang="ml" className="max-w-[12ch] text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.45]">{lines.range.ml}</p><p className="mt-3 text-lg">{lines.range.en}</p></div></div>
        <div className="film-only"><div className={`b5 beat-later ${beat} !justify-start pt-[18vh]`}><Pouches /><p className="max-w-[10ch] font-display text-hero">Take Pala home.</p><Actions /></div></div>
        <div className="hero-static-pouches"><Pouches /></div>
      </div>
    </section>
  );
}
