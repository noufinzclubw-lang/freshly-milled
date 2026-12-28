import Link from "next/link";
import { categories } from "@/data/products";
import { directionsUrl, lines, nav, policies, site, whatsappUrl } from "@/data/site";
import Landscape from "./Landscape";

const a = "link-line inline-block py-1.5";

function List({ title, items }: { title: string; items: readonly { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-3 text-xl">{title}</h2>
      <ul>{items.map((i) => <li key={i.href}><Link href={i.href} className={a}>{i.label}</Link></li>)}</ul>
    </nav>
  );
}

export default function Footer() {
  const { address: ad } = site;
  return (
    <footer className="bg-olive-950 text-cream-200">
      <Landscape ground="#1E1F0D" className="h-56 text-olive-500 sm:h-72 lg:h-[26rem]" />
      <div className="wrap pt-12 pb-10">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <p lang="ml" className="text-3xl text-cream-100 sm:text-5xl">{lines.range.ml}</p>
          <p>{lines.range.en}</p>
        </div>
        <div className="grid gap-x-10 gap-y-12 border-t border-olive-500/50 pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.5fr]">
          <List title="Shop" items={[...categories.map((c) => ({ href: `/shop/${c.slug}`, label: c.name })), { href: "/shop", label: "Shop all" }]} />
          <List title="Explore" items={nav} />
          <List title="Help" items={policies} />
          <section aria-labelledby="visit-foot">
            <h2 id="visit-foot" className="mb-3 text-xl">Visit or call</h2>
            <address className="not-italic">
              <p className="py-1.5">{ad.street}, {ad.locality},<br />{ad.district}, {ad.region} {ad.postalCode}</p>
              <p className="py-1.5">{site.hours.label}<br />{site.hours.closed}</p>
              <ul>
                {[site.phone, site.secondPhone].map((p) => p && <li key={p.tel}><a href={`tel:${p.tel}`} className={a}>{p.display}</a></li>)}
                {site.email && <li><a href={`mailto:${site.email}`} className={a}>{site.email}</a></li>}
                <li><a href={whatsappUrl()} target="_blank" rel="noopener" className={a}>WhatsApp</a></li>
                <li><a href={directionsUrl} target="_blank" rel="noopener" className={a}>Get directions</a></li>
              </ul>
            </address>
          </section>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-olive-500/50 pt-6 text-[0.9375rem]">
          <p>{site.initiative}</p>
          {site.fssai && <p>FSSAI {site.fssai}</p>}
          {site.gstin && <p>GSTIN {site.gstin}</p>}
          <p className="flex gap-6">
            <a href={site.social.instagram} target="_blank" rel="noopener" className="link-line">Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener" className="link-line">Facebook</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
