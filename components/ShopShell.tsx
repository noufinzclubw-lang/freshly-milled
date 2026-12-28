import Link from "next/link";
import { Suspense } from "react";
import { categories, type Product } from "@/data/products";
import Landscape from "./Landscape";
import ShopGrid, { PlainGrid } from "./ShopGrid";

export default function ShopShell({ active, items, children }: { active?: string; items: Product[]; children: React.ReactNode }) {
  const tab = "inline-flex min-h-11 items-center border-b-2 whitespace-nowrap";
  return (
    <div className="page">
      <div className="wrap">
        {children}
        <nav aria-label="Categories" className="mb-10 border-b border-olive-500/60">
          <ul className="-mb-px flex flex-wrap gap-x-6">
            {[{ slug: "", name: "All", accent: "#485400" }, ...categories].map((c) => {
              const on = c.slug === (active ?? "");
              return <li key={c.slug}><Link href={c.slug ? `/shop/${c.slug}` : "/shop"} aria-current={on ? "page" : undefined} className={`${tab} ${on ? "font-semibold" : ""}`} style={{ borderColor: on ? c.accent : "transparent" }}>{c.name}</Link></li>;
            })}
          </ul>
        </nav>
        <div id="search"><Suspense fallback={<PlainGrid items={items} />}><ShopGrid items={items} /></Suspense></div>
      </div>
      <aside className="relative mt-24 overflow-hidden bg-olive-700 text-cream-100">
        <Landscape ground="#485400" className="absolute bottom-0 h-full text-olive-500 opacity-60" />
        <div className="wrap relative flex flex-wrap items-center justify-between gap-6 py-14"><p className="max-w-[24ch] font-display text-4xl">Need larger quantities?</p><Link href="/bulk-orders" className="btn border-cream-100 bg-cream-100 text-olive-950 hover:bg-cream-200">Ask for a bulk quote</Link></div>
      </aside>
    </div>
  );
}
