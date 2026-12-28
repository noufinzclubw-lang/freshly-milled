"use client";
import { useState } from "react";
import type { Product } from "@/data/products";
import { whatsappUrl } from "@/data/site";
import { MAX_QTY, useCart } from "@/lib/cart";
import { inr, priced } from "@/lib/order";
import { useUI } from "@/lib/ui";

export function AddButton({ product: p, className = "" }: { product: Product; className?: string }) {
  const add = useCart((s) => s.add), open = useUI((s) => s.setDrawer);
  return <button type="button" disabled={!p.inStock} aria-label={`Add ${p.name} to cart`} onClick={() => { add(p.slug, p.variants[0].id); open(true); }} className={`btn hover:bg-olive-700 hover:text-cream-100 disabled:opacity-60 ${className}`}>{p.inStock ? "Add to cart" : "Out of stock"}</button>;
}

export function AddMany({ slugs, label }: { slugs: { slug: string; variantId: string }[]; label: string }) {
  const add = useCart((s) => s.add), open = useUI((s) => s.setDrawer);
  return <button type="button" className="btn btn-dark" onClick={() => { slugs.forEach((s) => add(s.slug, s.variantId)); open(true); }}>{label}</button>;
}

export function Stepper({ qty, set, name }: { qty: number; set: (n: number) => void; name: string }) {
  const b = "grid size-11 place-items-center text-xl disabled:opacity-40";
  return (
    <div role="group" aria-label={`Quantity of ${name}`} className="inline-flex items-center rounded-sm border border-current">
      <button type="button" className={b} aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => set(qty - 1)}>−</button>
      <span className="min-w-8 text-center font-semibold" aria-live="polite">{qty}</span>
      <button type="button" className={b} aria-label="Increase quantity" disabled={qty >= MAX_QTY} onClick={() => set(qty + 1)}>+</button>
    </div>
  );
}

export function BuyPanel({ product: p }: { product: Product }) {
  const [vid, setVid] = useState(p.variants[0].id), [qty, setQty] = useState(1);
  const add = useCart((s) => s.add), open = useUI((s) => s.setDrawer);
  const v = p.variants.find((x) => x.id === vid) ?? p.variants[0];
  const price = priced(v) ? inr(v.price) : "Price on WhatsApp";
  const addNow = () => { add(p.slug, v.id, qty); open(true); };
  const msg = `Hello Freshly Milled, I would like to order:\n${p.name} | ${v.label} × ${qty}\n${priced(v) ? `Price: ${inr(v.price * qty)}` : "Please tell me the price."}`;
  const label = p.inStock ? "Add to cart" : "Out of stock";
  return (
    <div>
      <p className="font-display text-3xl">{price}{priced(v) && v.mrp && v.mrp > v.price && <s className="ml-3 font-sans text-lg">MRP {inr(v.mrp)}</s>}</p>
      <fieldset className="mt-6">
        <legend className="mb-2 font-semibold">Pack</legend>
        <div className="flex flex-wrap gap-2">
          {p.variants.map((x) => <label key={x.id} className="btn cursor-pointer has-checked:bg-olive-700 has-checked:text-cream-100 has-focus-visible:outline-2 has-focus-visible:outline-offset-3"><input type="radio" name="pack" className="sr-only" checked={x.id === v.id} onChange={() => setVid(x.id)} />{x.label}</label>)}
        </div>
      </fieldset>
      <div className="mt-6 flex flex-wrap gap-3">
        <Stepper qty={qty} set={setQty} name={p.name} />
        <button type="button" disabled={!p.inStock} onClick={addNow} className="btn btn-dark flex-1 disabled:opacity-60">{label}</button>
      </div>
      <a href={whatsappUrl(msg)} target="_blank" rel="noopener" className="btn mt-3 w-full hover:bg-olive-950 hover:text-cream-100">Order on WhatsApp</a>
      {/* Sits above the bottom bar on phones */}
      <div className="fixed inset-x-0 bottom-(--bar-h) z-20 flex items-center justify-between gap-4 border-t border-olive-500/60 bg-cream-200 px-5 py-2.5 lg:hidden">
        <p className="min-w-0 leading-tight"><span className="block truncate font-semibold">{p.name}</span><span className="text-[0.9375rem]">{price}</span></p>
        <button type="button" disabled={!p.inStock} onClick={addNow} className="btn btn-dark shrink-0 disabled:opacity-60">{label}</button>
      </div>
    </div>
  );
}

export function Zoom({ children, big, alt }: { children: React.ReactNode; big: string; alt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="absolute inset-0 cursor-zoom-in" aria-label={`Zoom photo: ${alt}`} onClick={() => setOpen(true)}>{children}</button>
      {open && (
        <dialog ref={(d) => { if (d && !d.open) d.showModal(); }} onClose={() => setOpen(false)} aria-label={alt} data-lenis-prevent className="menu overflow-auto bg-olive-950">
          <button type="button" autoFocus onClick={() => setOpen(false)} className="btn fixed top-4 right-4 bg-cream-100 text-olive-950">Close</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={big} alt={alt} className="mx-auto w-[1400px] max-w-none" />
        </dialog>
      )}
    </>
  );
}
