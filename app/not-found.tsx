import Link from "next/link";
import { categories } from "@/data/products";
export default function NotFound() {
  return (
    <div className="page wrap min-h-[70svh]"><h1 className="text-5xl lg:text-7xl">This shelf is empty.</h1><p className="mt-5 mb-8">The page you wanted is not here. Search for a product, or pick a shelf.</p>
      <form action="/shop" className="mb-10 flex max-w-xl items-end gap-3"><div className="flex-1"><label htmlFor="nf" className="mb-1 block font-semibold">Search</label><input id="nf" name="q" type="search" className="field" /></div><button className="btn btn-dark">Search</button></form>
      <ul className="flex flex-wrap gap-3">{categories.map((c) => <li key={c.slug}><Link href={`/shop/${c.slug}`} className="btn">{c.name}</Link></li>)}</ul></div>
  );
}
