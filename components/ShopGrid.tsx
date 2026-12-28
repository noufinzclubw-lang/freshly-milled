"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { getCategory, products, type Product } from "@/data/products";
import { priced } from "@/lib/order";
import ProductCard from "./ProductCard";

const anyPrice = products.some((p) => p.variants.some(priced));
const low = (p: Product) => Math.min(...p.variants.filter(priced).map((v) => v.price), Infinity);
const grid = "grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8";

export function PlainGrid({ items }: { items: Product[] }) {
  return <ul className={grid}>{items.map((p) => <li key={p.slug}><ProductCard product={p} h="h2" /></li>)}</ul>;
}

/** Search and sort live in the URL (?q=&sort=), so results can be shared and survive the back button. */
export default function ShopGrid({ items }: { items: Product[] }) {
  const sp = useSearchParams(), q = sp.get("q") ?? "", sort = sp.get("sort") ?? "", input = useRef<HTMLInputElement>(null);
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(window.location.search);
    if (v) n.set(k, v); else n.delete(k);
    window.history.replaceState(null, "", `${window.location.pathname}${n.size ? `?${n}` : ""}`);
  };
  useEffect(() => { if (window.location.hash === "#search") input.current?.focus(); }, []);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter((p) => { const hay = [p.name, p.nameMl, p.short, getCategory(p.category)?.name, ...p.uses].join(" ").toLowerCase(); return words.every((w) => hay.includes(w)); });
  if (sort === "az") shown.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "price") shown.sort((a, b) => (low(a) === low(b) ? 0 : low(a) - low(b)));
  else if (!sort) shown.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  return (
    <>
      <div className="mb-10 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div><label htmlFor="q" className="mb-1 block font-semibold">Search</label><input ref={input} id="q" type="search" className="field" defaultValue={q} onChange={(e) => set("q", e.target.value)} autoComplete="off" /></div>
        <div><label htmlFor="sort" className="mb-1 block font-semibold">Sort by</label><select id="sort" className="field" value={sort} onChange={(e) => set("sort", e.target.value)}><option value="">Favourites first</option><option value="az">Name, A to Z</option>{anyPrice && <option value="price">Price, low to high</option>}</select></div>
      </div>
      <p role="status" className="mb-6">{shown.length} {shown.length === 1 ? "product" : "products"}</p>
      {shown.length ? <PlainGrid items={shown} /> : <p className="font-display text-2xl">Nothing matches “{q}”. Try a shorter word, such as “chilli” or “rice”.</p>}
    </>
  );
}
