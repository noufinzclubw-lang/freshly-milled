import Image from "next/image";
import Link from "next/link";
import BulkForm from "@/components/BulkForm";
import { Crumbs, Faqs, JsonLd } from "@/components/bits";
import { bulkFaqs } from "@/data/faq";
import { getProduct } from "@/data/products";
import { meta } from "@/lib/seo";

export const metadata = meta("/bulk-orders", "Bulk spice orders in Kerala", "Bulk spices, puttu podi, rice and masalas for shops, restaurants, caterers and gifting. Send Freshly Milled in Pala your list and get a quote.");
const WHO = [["Retailers", "Stock powders, whole spices and puttu podi on your own shelves."], ["Restaurants and hotels", "Keep the kitchen supplied with the spices you use most."], ["Caterers", "Send one list for the whole menu."], ["Gifting and events", "Put together spices, honey, ghee and nuts for guests."]];
const STEPS = ["Choose your products and quantities in the form.", "Send it to us. We check what is available.", "We reply with a quote, and you decide."];

export default async function BulkPage({ searchParams }: { searchParams: Promise<{ product?: string | string[]; from?: string }> }) {
  const { product, from } = await searchParams;
  return (
    <div className="page wrap">
      <JsonLd data={{ "@type": "FAQPage", mainEntity: bulkFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <Crumbs items={[{ href: "/bulk-orders", label: "Bulk Orders" }]} />
      <header className="grid items-end gap-10 lg:grid-cols-2"><div><h1 className="text-hero">Spice by the sack.</h1><p className="mt-6 max-w-[44ch] text-lg">Tell us what your kitchen, shop or event needs. We will reply with a quote.</p><a href="#enquiry" className="btn btn-dark mt-8">Start an enquiry</a></div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm"><Image src="/img/meat-masala.jpg" alt="Whole and ground spices on a dark table" fill preload sizes="(width < 64rem) 100vw, 50vw" className="object-cover" /></div></header>
      <div className="my-20 grid gap-14 lg:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="who"><h2 id="who" className="mb-6 text-4xl">Who it is for</h2><dl className="grid gap-x-10 sm:grid-cols-2">{WHO.map(([t, d]) => <div key={t} className="border-t border-olive-500/60 py-5"><dt className="font-display text-2xl">{t}</dt><dd className="mt-1">{d}</dd></div>)}</dl></section>
        <section aria-labelledby="how"><h2 id="how" className="mb-6 text-4xl">How it works</h2><ol>{STEPS.map((s, i) => <li key={s} className="flex gap-5 border-t border-olive-500/60 py-5"><span className="font-display text-2xl" aria-hidden="true">{i + 1}</span>{s}</li>)}</ol></section>
      </div>
      <section id="enquiry" aria-labelledby="enq" className="grid gap-10 lg:grid-cols-[1fr_2fr]"><div><h2 id="enq" className="text-4xl lg:text-5xl">Your enquiry</h2><p className="mt-4">Not sure what you need? <Link href="/shop" className="underline underline-offset-4">See the shop</Link> or <Link href="/contact" className="underline underline-offset-4">contact us</Link>.</p></div>
        <BulkForm preselect={typeof product === "string" ? getProduct(product)?.name : undefined} fromCart={from === "cart"} emailOn={!!(process.env.RESEND_API_KEY && process.env.BULK_ENQUIRY_EMAIL)} /></section>
      <section aria-labelledby="bf" className="mt-24 grid gap-10 lg:grid-cols-[1fr_2fr]"><div><h2 id="bf" className="text-4xl">Questions</h2><p className="mt-4"><Link href="/faq" className="underline underline-offset-4">Read all FAQs</Link></p></div><Faqs items={bulkFaqs} /></section>
    </div>
  );
}
