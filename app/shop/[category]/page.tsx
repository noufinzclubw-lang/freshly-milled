import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShopShell from "@/components/ShopShell";
import { Crumbs } from "@/components/bits";
import { categories, getCategory, productsIn } from "@/data/products";
import { recipes } from "@/data/recipes";
import { lines } from "@/data/site";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));
const LINE: Record<string, { ml: string; en: string }> = { "chilli-powders": lines.kashmiri, "spice-powders": lines.health, "rice-millets": lines.matta, pantry: lines.honey };

export async function generateMetadata({ params }: P) {
  const c = getCategory((await params).category);
  return c ? meta(`/shop/${c.slug}`, `${c.name} from Pala, Kerala`, `${c.blurb} ${productsIn(c.slug).slice(0, 4).map((p) => p.name).join(", ")} from Freshly Milled in Pala, Kerala.`) : {};
}

export default async function CategoryPage({ params }: P) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const items = productsIn(c.slug), slugs = items.map((p) => p.slug), line = LINE[c.slug];
  const recipe = recipes.find((r) => r.category === c.slug) ?? recipes.find((r) => r.ingredients.some((i) => i.product && slugs.includes(i.product))) ?? recipes[0];
  return (
    <>
      <ShopShell active={c.slug} items={items}>
        <Crumbs items={[{ href: "/shop", label: "Shop" }, { href: `/shop/${c.slug}`, label: c.name }]} />
        <header className="mb-12 grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div><h1 className="text-[clamp(2.75rem,6vw,5.5rem)] leading-none">{c.name}</h1><p className="mt-5 text-lg">{c.blurb}</p>{line && <><p lang="ml" className="mt-6 text-2xl">{line.ml}</p><p>{line.en}</p></>}</div>
          {c.image && <div className="relative aspect-[16/9] overflow-hidden rounded-sm border-b-8" style={{ borderColor: c.accent }}><Image src={c.image} alt="" fill preload sizes="(width < 64rem) 100vw, 45vw" className="object-cover" /></div>}
        </header>
      </ShopShell>
      <section aria-label="Keep looking" className="wrap grid gap-x-10 pb-20 md:grid-cols-3">
        {[...c.related.map((s) => ({ href: `/shop/${s}`, k: "Next shelf", n: getCategory(s)!.name })), { href: `/recipes/${recipe.slug}`, k: "Recipe", n: recipe.name }].map((l) => <Link key={l.href} href={l.href} className="border-t border-olive-500/60 py-6"><span className="block">{l.k}</span><span className="link-line font-display text-3xl">{l.n}</span></Link>)}
      </section>
    </>
  );
}
