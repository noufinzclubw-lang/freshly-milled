import Link from "next/link";
import { Crumbs, Faqs, JsonLd } from "@/components/bits";
import { faqs } from "@/data/faq";
import { policies } from "@/data/site";
import { meta } from "@/lib/seo";
export const metadata = meta("/faq", "Questions and answers", "Store hours, location, WhatsApp ordering, pickup, bulk orders and spice storage at Freshly Milled in Pala, Kerala.");
export default function FaqPage() {
  return <div className="page wrap"><JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} /><Crumbs items={[{ href: "/faq", label: "FAQ" }]} /><h1 className="mb-12 text-hero">Good questions</h1><Faqs items={faqs} />
    <p className="mt-10 flex flex-wrap gap-x-8">{[{ href: "/bulk-orders", label: "Bulk orders" }, { href: "/shop", label: "Shop" }, { href: "/contact", label: "Contact" }, ...policies.slice(1)].map((l) => <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center underline underline-offset-4">{l.label}</Link>)}</p></div>;
}
