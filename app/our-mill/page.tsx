import Image from "next/image";
import Link from "next/link";
import Landscape from "@/components/Landscape";
import ProductCard from "@/components/ProductCard";
import { Crumbs } from "@/components/bits";
import { products } from "@/data/products";
import { lines, site } from "@/data/site";
import { meta } from "@/lib/seo";

export const metadata = meta("/our-mill", "Our mill in Pala", "Choose it, mill it, take it home. How Freshly Milled, an initiative by Pala Spice Company, works with whole spices in Pala, Kerala.");
const PARTS = [
  ["Choose", "Good powder starts before the mill. It starts with whole turmeric, coriander and chillies that you can see, smell and recognise.", "/img/coriander-powder.jpg", "Whole coriander seeds in a bowl"],
  ["Mill", "Milling opens a spice up. The colour spreads, the aroma rises, and a hard seed becomes something you can cook with.", "/img/millstone.jpg", "An old millstone grinding flour"],
  ["Pack", "Powders, puttu podi and flours are packed for the shelf. From there it is a short trip to your kitchen.", "/img/chicken-masala.jpg", "Spoons filled with ground spices"],
];
export default function OurMill() {
  return (
    <>
      <header className="relative overflow-hidden bg-olive-950 pt-(--header-h) text-cream-100">
        <div className="wrap relative z-10 pt-14"><Crumbs items={[{ href: "/our-mill", label: "Our Mill" }]} /><h1 className="text-hero">Choose it. <br />Mill it. <br />Take it home.</h1><p className="mt-6 max-w-[46ch] text-lg">{site.name} is an initiative by Pala Spice Company, bringing customers rich, aromatic spices.</p></div>
        <Landscape draw="load" ground="#1E1F0D" className="h-64 text-olive-500 lg:h-96" />
      </header>
      <div className="wrap py-10 lg:py-20">
        {PARTS.map(([t, d, src, alt], i) => <section key={t} className="grid items-center gap-8 py-10 lg:grid-cols-12 lg:gap-16 lg:py-16"><div className={`relative aspect-[4/3] overflow-hidden rounded-sm lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}><Image src={src} alt={alt} fill sizes="(width < 64rem) 100vw, 58vw" className="object-cover" /></div><div className="lg:col-span-5"><h2 className="text-5xl lg:text-7xl">{t}</h2><p className="mt-5 text-lg">{d}</p></div></section>)}
      </div>
      <section className="bg-cream-200 py-20"><div className="wrap grid gap-10 lg:grid-cols-2"><div><h2 className="text-5xl">In Pala, among the hills</h2><p className="mt-5 max-w-[50ch]">The store is at Chethimattom, Pala, in Kottayam district. The hills and paddy fields drawn across this site come from the artwork on our pouches. Come in, see what is on the shelves and ask us anything.</p><Link href="/contact" className="btn btn-dark mt-7">Visit or call</Link></div><p lang="ml" className="self-end text-4xl lg:text-right">{lines.range.ml}</p></div></section>
      <section className="wrap py-20"><div className="mb-10 flex flex-wrap items-end justify-between gap-6"><h2 className="text-5xl">Take some home</h2><Link href="/shop" className="btn">Shop all</Link></div><ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8">{products.filter((p) => p.featured).slice(0, 4).map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}</ul></section>
    </>
  );
}
