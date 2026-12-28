import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { site } from "@/data/site";

export const JsonLd = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;

export function Crumbs({ items }: { items: { href: string; label: string }[] }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-[0.9375rem]">
      <ol className="flex flex-wrap gap-x-2">
        {all.map((c, i) => <li key={c.href} className="flex gap-2">{i > 0 && <span aria-hidden="true">/</span>}{i < all.length - 1 ? <Link href={c.href} className="underline underline-offset-4">{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
      </ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: site.url + (c.href === "/" ? "" : c.href) })) }} />
    </nav>
  );
}

/** Product photo, or an engraved tile in the category colour when there is no honest photo yet. Parent must be positioned. */
export function Photo({ product: p, sizes, priority, className = "" }: { product: Product; sizes: string; priority?: boolean; className?: string }) {
  const img = p.images[0];
  if (img) return <Image src={img.src} alt={img.alt} fill sizes={sizes} preload={priority} className={`object-cover ${className}`} />;
  return <span aria-hidden="true" className={`absolute inset-0 bg-cover bg-bottom ${className}`} style={{ backgroundColor: p.accent, backgroundImage: "url(/img/engraving.svg)" }} />;
}

export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-b border-olive-500/60">
      {items.map((f) => (
        <details key={f.q} className="group border-t border-olive-500/60">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-xl [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden="true" className="text-2xl transition-transform duration-500 group-open:rotate-45">+</span></summary>
          <p className="max-w-[65ch] pb-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
