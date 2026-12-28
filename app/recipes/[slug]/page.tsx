import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddMany } from "@/components/Buy";
import { Crumbs, JsonLd } from "@/components/bits";
import { getCategory, getProduct } from "@/data/products";
import { getRecipe, recipes } from "@/data/recipes";
import { site } from "@/data/site";
import { meta } from "@/lib/seo";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => recipes.map((r) => ({ slug: r.slug }));
export async function generateMetadata({ params }: P) { const r = getRecipe((await params).slug); return r ? meta(`/recipes/${r.slug}`, `${r.name} recipe`, `${r.intro} Takes ${r.prep + r.cook} minutes and serves ${r.serves}.`, r.image ?? undefined) : {}; }

export default async function RecipePage({ params }: P) {
  const r = getRecipe((await params).slug);
  if (!r) notFound();
  const used = r.ingredients.flatMap((i) => (i.product ? getProduct(i.product) ?? [] : [])), next = getRecipe(r.related)!, c = getCategory(r.category)!;
  return (
    <article className="page wrap">
      <JsonLd data={{ "@type": "Recipe", name: r.name, description: r.intro, ...(r.image && { image: site.url + r.image }), author: { "@type": "Organization", name: site.name }, recipeCuisine: "Kerala", prepTime: `PT${r.prep}M`, cookTime: `PT${r.cook}M`, totalTime: `PT${r.prep + r.cook}M`, recipeYield: `${r.serves} servings`, recipeIngredient: r.ingredients.map((i) => i.text), recipeInstructions: r.steps.map((text) => ({ "@type": "HowToStep", text })) }} />
      <Crumbs items={[{ href: "/recipes", label: "Recipes" }, { href: `/recipes/${r.slug}`, label: r.name }]} />
      <header className="grid items-end gap-10 lg:grid-cols-[1fr_1.2fr]"><div><h1 className="text-[clamp(2.75rem,6vw,5.5rem)] leading-none">{r.name}</h1><p className="mt-5 text-lg">{r.intro}</p><p className="mt-4">Prep {r.prep} minutes. Cook {r.cook} minutes. Serves {r.serves}.</p></div>{r.image && <div className="relative aspect-[4/3] overflow-hidden rounded-sm"><Image src={r.image} alt={r.alt} fill preload sizes="(width < 64rem) 100vw, 55vw" className="object-cover" /></div>}</header>
      <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <section aria-labelledby="ing"><h2 id="ing" className="mb-4 text-4xl">Ingredients</h2><ul className="mb-7">{r.ingredients.map((i) => <li key={i.text} className="border-t border-olive-500/60 py-2.5">{i.product && getProduct(i.product) ? <Link href={`/product/${i.product}`} className="underline underline-offset-4">{i.text}</Link> : i.text}</li>)}</ul><AddMany label="Add these spices to cart" slugs={used.filter((p) => p.inStock).map((p) => ({ slug: p.slug, variantId: p.variants[0].id }))} /></section>
        <section aria-labelledby="met"><h2 id="met" className="mb-4 text-4xl">Method</h2><ol>{r.steps.map((s, i) => <li key={s} className="flex gap-6 border-t border-olive-500/60 py-5 text-lg"><span aria-hidden="true" className="w-6 shrink-0 font-display text-2xl">{i + 1}</span>{s}</li>)}</ol></section>
      </div>
      <nav aria-label="More" className="mt-16 grid gap-x-10 md:grid-cols-2">{[["Cook next", next.name, `/recipes/${next.slug}`], ["From the shelf", c.name, `/shop/${c.slug}`]].map(([k, n, h]) => <Link key={h} href={h} className="border-t border-olive-500/60 py-6"><span className="block">{k}</span><span className="link-line font-display text-3xl">{n}</span></Link>)}</nav>
    </article>
  );
}
