import Image from "next/image";
import Link from "next/link";
import { Crumbs } from "@/components/bits";
import { recipes } from "@/data/recipes";
import { meta } from "@/lib/seo";
export const metadata = meta("/recipes", "Kerala recipes", "Kerala chicken curry, wheat puttu, Kashmiri chilli fish curry and matta rice with moru curry, step by step.");
export default function Recipes() {
  return (
    <div className="page wrap"><Crumbs items={[{ href: "/recipes", label: "Recipes" }]} /><h1 className="mb-14 max-w-[12ch] text-hero">Now, we cook.</h1>
      <ul className="grid gap-x-10 gap-y-16 lg:grid-cols-12">{recipes.map((r, i) => <li key={r.slug} className={["lg:col-span-7", "lg:col-span-5 lg:mt-32", "lg:col-span-5", "lg:col-span-7 lg:mt-20"][i % 4]}><Link href={`/recipes/${r.slug}`} className="group block"><span className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-olive-700">{r.image && <Image src={r.image} alt={r.alt} fill preload={i === 0} sizes="(width < 64rem) 100vw, 55vw" className="object-cover transition-transform duration-1000 ease-weighted group-hover:scale-105" />}</span><h2 className="mt-4 text-4xl">{r.name}</h2><p className="mt-2">{r.intro}</p><p className="mt-1">{r.prep + r.cook} minutes, serves {r.serves}</p></Link></li>)}</ul>
    </div>
  );
}
