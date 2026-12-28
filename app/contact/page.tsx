import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { StoreInfo, StoreMap } from "@/components/Visit";
import { Crumbs } from "@/components/bits";
import { site, whatsappUrl } from "@/data/site";
import { meta } from "@/lib/seo";
export const metadata = meta("/contact", "Contact and directions", "Visit Freshly Milled, a spice shop at Chethimattom, Pala, Kerala 686575. Open Monday to Saturday, 9 AM to 8 PM. Call or WhatsApp +91 77360 08777.");
export default function Contact() {
  return (
    <div className="page wrap"><Crumbs items={[{ href: "/contact", label: "Contact" }]} /><h1 className="mb-8 text-hero">Come by, or call.</h1>
      <div className="mb-14 flex flex-wrap gap-3"><a className="btn btn-dark" href={`tel:${site.phone.tel}`}>Call {site.phone.display}</a><a className="btn" href={whatsappUrl()} target="_blank" rel="noopener">Message on WhatsApp</a></div>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]"><StoreInfo /><StoreMap /></div>
      <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.5fr]"><div><h2 className="text-4xl">Send a message</h2><p className="mt-4">This opens WhatsApp with your message ready to send.</p><ul className="mt-6">{[["/bulk-orders", "Bulk orders"], ["/shop", "Shop"], ["/faq", "FAQ"], ["/shipping-returns", "Shipping and returns"]].map(([h, l]) => <li key={h}><Link href={h} className="inline-flex min-h-11 items-center underline underline-offset-4">{l}</Link></li>)}</ul></div><ContactForm /></div>
    </div>
  );
}
