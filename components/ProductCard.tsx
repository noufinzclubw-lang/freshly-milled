import Link from "next/link";
import type { Product } from "@/data/products";
import { inr, priced } from "@/lib/order";
import { AddButton } from "./Buy";
import { Photo } from "./bits";

export const priceLabel = (p: Product) => {
  const all = p.variants.filter(priced).map((v) => v.price);
  return all.length ? `${p.variants.length > 1 ? "From " : ""}${inr(Math.min(...all))}` : "Price on WhatsApp";
};

export default function ProductCard({ product: p, tall, sizes = "(width < 48rem) 50vw, 25vw", h: H = "h3" }: { product: Product; tall?: boolean; sizes?: string; h?: "h2" | "h3" }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className={`relative overflow-hidden rounded-sm ${tall ? "aspect-[3/4]" : "aspect-square"}`}>
        <Photo product={p} sizes={sizes} className="transition-transform duration-1000 ease-weighted group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col border-t-4 pt-3" style={{ borderColor: p.accent }}>
        <H className="text-xl leading-tight sm:text-2xl"><Link href={`/product/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link></H>
        {p.nameMl && <p lang="ml" className="mt-1 text-[0.9375rem]">{p.nameMl}</p>}
        <p className="mt-1 mb-3 text-[0.9375rem]">{priceLabel(p)}</p>
        <AddButton product={p} className="relative z-10 mt-auto w-full" />
      </div>
    </article>
  );
}
