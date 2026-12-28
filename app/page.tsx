import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Landscape from "@/components/Landscape";
import Process from "@/components/Process";
import ProductCard from "@/components/ProductCard";
import { StoreInfo, StoreMap } from "@/components/Visit";
import { JsonLd } from "@/components/bits";
import { categories, getProduct, products } from "@/data/products";
import { googleListingUrl, lines, site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { title: "Freshly Milled | Spice shop and mill in Pala, Kerala", description: site.description, url: "/", siteName: site.name, locale: "en_IN", type: "website", images: ["/og.jpg"] } };

// Asymmetric 12-column layout, one entry per category in order.
const SPANS = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-4", "lg:col-span-8", "lg:col-span-7", "lg:col-span-5"];
const h2 = "text-5xl lg:text-7xl";

export default function Home() {
  const favourites = products.filter((p) => p.featured);
  const puttu = ["wheat-puttu-podi", "steamed-rice-puttu-podi", "steamed-cholam-puttu-podi"].map((s) => getProduct(s)!);
  return (
    <>
      <JsonLd data={{ "@type": "Store", name: site.name, description: site.description, url: site.url, image: `${site.url}/og.jpg`, telephone: site.phone.tel, address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.locality, addressRegion: site.address.region, postalCode: site.address.postalCode, addressCountry: "IN" }, geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng }, openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" }, sameAs: Object.values(site.social) }} />
      <Hero />

      <section id="categories" className="wrap py-20 lg:py-36">
        <div className="mb-12 grid items-end gap-6 lg:grid-cols-[2fr_1fr]">
          <h2 className={h2}>Shop by shelf</h2>
          <p>Freshly Milled is a spice shop in Pala, with powders, whole spices, puttu podi, rice and pantry staples on seven shelves.</p>
        </div>
        <ul className="grid gap-4 lg:auto-rows-[17rem] lg:grid-cols-12">
          {categories.map((c, i) => (
            <li key={c.slug} className={SPANS[i]}>
              <Link href={`/shop/${c.slug}`} className="group relative flex h-56 items-end overflow-hidden rounded-sm text-cream-100 lg:h-full">
                {c.image && <Image src={c.image} alt="" fill sizes="(width < 64rem) 100vw, 60vw" className="object-cover transition-transform duration-1000 ease-weighted group-hover:scale-105" />}
                {/* Colour panel slides down to reveal the raw ingredient */}
                <span aria-hidden="true" className="absolute inset-0 translate-y-[52%] bg-olive-950/85 transition-transform duration-1000 ease-weighted group-hover:translate-y-[66%] group-focus-visible:translate-y-[66%]" style={{ borderTop: `6px solid ${c.accent}` }} />
                <span className="relative p-5 lg:p-6"><span className="block font-display text-2xl leading-tight lg:text-3xl">{c.name}</span><span className="block leading-snug lg:mt-1">{c.blurb}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="favourites" className="bg-cream-200 py-20 lg:py-32">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><h2 className={h2}>From our shelves</h2><Link href="/shop" className="btn hover:bg-olive-700 hover:text-cream-100">Shop all</Link></div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-10">
            {favourites.map((p, i) => <li key={p.slug} className={i % 3 === 1 ? "lg:mt-24" : ""}><ProductCard product={p} tall sizes="(width < 64rem) 50vw, 33vw" /></li>)}
          </ul>
        </div>
      </section>

      <Process />

      <section id="kashmiri" className="relative overflow-hidden bg-[#4a1208] text-cream-100">
        <Image src="/img/dried-chillies.jpg" alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="wrap relative grid min-h-[85svh] items-center gap-10 py-24 lg:grid-cols-2">
          <div className="rise">
            <h2 lang="ml" className="font-ml text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.45] font-bold">{lines.kashmiri.ml}</h2>
            <p className="mt-3 font-display text-3xl">{lines.kashmiri.en}</p>
            <p className="mt-5 max-w-[42ch]">A gentle, rounded heat and a faintly sweet aroma that opens up in hot oil. Kashmiri chilli powder is for flavour as much as colour.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/shop/chilli-powders" className="btn border-cream-100 bg-cream-100 text-olive-950 hover:bg-cream-200">See the chilli powders</Link><Link href="/recipes/kashmiri-chilli-fish-curry" className="btn hover:bg-cream-100 hover:text-olive-950">Cook the fish curry</Link></div>
          </div>
          {site.chilliPouch && <Image {...site.chilliPouch} alt={site.chilliPouch.alt} className="mx-auto h-auto max-h-[60vh] w-auto drop-shadow-2xl" />}
        </div>
      </section>

      <section id="breakfast" className="wrap py-20 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <h2 className={h2}>The puttu shelf</h2>
            <p className="mt-6">Wheat, rice or cholam. Three puttu podis for three different mornings.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/shop/puttu-podi-flours" className="btn btn-dark">Shop puttu podi</Link><Link href="/recipes/wheat-puttu" className="btn hover:bg-olive-700 hover:text-cream-100">How to make puttu</Link></div>
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">{puttu.map((p) => <li key={p.slug}><ProductCard product={p} tall /></li>)}</ul>
        </div>
      </section>

      <section id="bulk" className="relative overflow-hidden bg-olive-700 text-cream-100">
        <Landscape ground="#485400" className="absolute bottom-0 h-full text-olive-500 opacity-60" />
        <div className="wrap relative grid items-end gap-8 py-20 lg:grid-cols-[2fr_1fr] lg:py-32">
          <div><h2 className={h2}>Cooking for many?</h2><p className="mt-5 max-w-[46ch] text-lg">For shops, restaurants, caterers and gifting. Tell us what you need and how much, and we will reply with a quote.</p></div>
          <Link href="/bulk-orders" className="btn justify-self-start border-cream-100 bg-cream-100 text-olive-950 hover:bg-cream-200 lg:justify-self-end">Send a bulk enquiry</Link>
        </div>
      </section>

      <section id="reviews" className="wrap py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className={h2}>{site.google.rating} on Google, <br className="max-sm:hidden" />{site.google.count} reviews</h2>
          <a href={googleListingUrl} target="_blank" rel="noopener" className="btn hover:bg-olive-700 hover:text-cream-100">See us on Google</a>
        </div>
        {site.reviews.length > 0 && <ul className="mt-12 grid gap-8 md:grid-cols-3">{site.reviews.map((r) => <li key={r.name}><blockquote className="text-lg">{r.text}</blockquote><p className="mt-3 font-semibold">{r.name}</p></li>)}</ul>}
      </section>

      <section id="visit" className="bg-cream-200 py-20 lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div><h2 className={`mb-8 ${h2}`}>Visit the store</h2><StoreInfo /><p className="mt-6"><Link href="/contact" className="underline underline-offset-4">More ways to reach us</Link></p></div>
          <StoreMap />
        </div>
      </section>
    </>
  );
}
