import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyPanel, Zoom } from "@/components/Buy";
import ProductCard from "@/components/ProductCard";
import { Crumbs, JsonLd, Photo } from "@/components/bits";
import { getCategory, getProduct, products, type CategorySlug } from "@/data/products";
import { recipes } from "@/data/recipes";
import { site } from "@/data/site";
import { priced } from "@/lib/order";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: P) {
  const p = getProduct((await params).slug);
  return p ? meta(`/product/${p.slug}`, p.name, `${p.short} Order ${p.name} from Freshly Milled, a spice shop and mill in Pala, Kerala.`, p.images[0]?.src) : {};
}
const dry = "Keep in an airtight container, away from heat, light and steam. Always use a dry spoon.";
const STORAGE: Partial<Record<CategorySlug, string>> = { "puttu-podi-flours": "Keep in an airtight container in a cool, dry place. In humid weather, the fridge keeps flour fresh for longer.", "rice-millets": "Keep in a dry container with a tight lid, off the floor and away from damp." };
const OWN: Record<string, string> = { honey: "Keep the jar closed at room temperature. Do not refrigerate. Use a dry spoon.", ghee: "Keep the jar closed in a cool, dry place. Always use a clean, dry spoon." };

export default async function ProductPage({ params }: P) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const c = getCategory(p.category)!, img = p.images[0], offers = p.variants.filter(priced);
  const cook = p.recipes.length ? recipes.filter((r) => p.recipes.includes(r.slug)) : recipes.filter((r) => r.category === p.category || c.related.includes(r.category)).slice(0, 1);
  return (
    <div className="page wrap">
      <JsonLd data={{ "@type": "Product", name: p.name, description: p.description, brand: { "@type": "Brand", name: site.name }, category: c.name, url: `${site.url}/product/${p.slug}`, ...(img && { image: site.url + img.src }), ...(offers.length && { offers: offers.map((v) => ({ "@type": "Offer", name: v.label, price: v.price, priceCurrency: "INR", availability: `https://schema.org/${p.inStock ? "InStock" : "OutOfStock"}`, url: `${site.url}/product/${p.slug}` })) }) }} />
      <Crumbs items={[{ href: "/shop", label: "Shop" }, { href: `/shop/${c.slug}`, label: c.name }, { href: `/product/${p.slug}`, label: p.name }]} />
      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <figure className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-sm border-b-8 lg:aspect-[5/6] lg:max-h-[76vh] lg:w-full" style={{ borderColor: p.accent }}>
            {img ? <Zoom big={img.src} alt={img.alt}><Photo product={p} priority sizes="(width < 64rem) 100vw, 55vw" /></Zoom> : <Photo product={p} sizes="" />}
          </div>
          {img && <figcaption className="mt-2 text-[0.9375rem]">Photo shows the ingredient, not the pack.</figcaption>}
        </figure>
        <div>
          <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-none">{p.name}</h1>
          {p.nameMl && <p lang="ml" className="mt-3 text-2xl">{p.nameMl}</p>}
          <p className="mt-4 mb-8 text-lg">{p.short}</p>
          <BuyPanel product={p} />
          <p className="mt-10">{p.description}</p>
          <h2 className="mt-10 mb-2 text-2xl">Good for</h2>
          <ul className="list-disc pl-5">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
          <h2 className="mt-8 mb-2 text-2xl">How to store it</h2>
          <p>{OWN[p.slug] ?? STORAGE[p.category] ?? dry}</p>
          <h2 className="mt-8 mb-2 text-2xl">Cook with it</h2>
          <ul>{cook.map((r) => <li key={r.slug}><Link href={`/recipes/${r.slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{r.name}</Link></li>)}</ul>
          {p.bulkAvailable && <p className="mt-8 border-t border-olive-500/60 pt-5">Need more? <Link href={`/bulk-orders?product=${p.slug}`} className="font-semibold underline underline-offset-4">Ask for a bulk quote</Link></p>}
          <p className="mt-2">More from this shelf: <Link href={`/shop/${c.slug}`} className="underline underline-offset-4">{c.name}</Link></p>
        </div>
      </div>
      <section aria-labelledby="rel" className="mt-24"><h2 id="rel" className="mb-8 text-4xl lg:text-5xl">Goes well with</h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8">{p.related.map((s) => <li key={s}><ProductCard product={getProduct(s)!} /></li>)}</ul>
      </section>
    </div>
  );
}
