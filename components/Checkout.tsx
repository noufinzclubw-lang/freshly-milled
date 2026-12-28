"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { site, whatsappUrl } from "@/data/site";
import { useCart } from "@/lib/cart";
import { inr, orderMessage, orderRef, priced, resolve, totals } from "@/lib/order";
import { checkoutSchema } from "@/lib/schemas";
import { Field, aria } from "./Field";

type In = z.input<typeof checkoutSchema>; type Out = z.output<typeof checkoutSchema>;
type Order = { ref: string; details: Out };
const SENT = "freshly-milled-sent";
const promise = "Your order is confirmed once our team replies on WhatsApp with the price, availability and delivery charge.";

export default function Checkout() {
  const { lines, clear } = useCart();
  const [ready, setReady] = useState(false), [order, setOrder] = useState<Order | null>(null), [sent, setSent] = useState<{ ref: string; text: string } | null>(null), [copied, setCopied] = useState("");
  const { register, handleSubmit, watch, formState: { errors: e } } = useForm<In, unknown, Out>({ resolver: zodResolver(checkoutSchema), defaultValues: { method: "delivery" } });
  const head = useRef<HTMLHeadingElement>(null), first = useRef(true);
  // The "sent" step survives a reload, because phones may reload this tab after switching to WhatsApp.
  useEffect(() => { try { const s = sessionStorage.getItem(SENT); if (s) setSent(JSON.parse(s)); } catch {} setReady(true); }, []);
  useEffect(() => { if (first.current) { first.current = !ready; return; } window.scrollTo(0, 0); head.current?.focus({ preventScroll: true }); }, [order, sent, ready]);

  const items = resolve(lines), t = totals(items);
  const H = ({ children }: { children: React.ReactNode }) => <h1 ref={head} tabIndex={-1} className="mb-6 text-5xl outline-none lg:text-7xl">{children}</h1>;
  const text = order ? orderMessage(items, order.details, order.ref) : "";
  const leave = () => { try { sessionStorage.removeItem(SENT); } catch {} setSent(null); setOrder(null); };

  if (!ready) return <div className="min-h-[60svh]"><H>Checkout</H></div>;
  if (sent) return (
    <div className="max-w-2xl">
      <H>Have you pressed send?</H>
      <p className="text-lg">WhatsApp should have opened with your order, reference {sent.ref}. We only get it after you press send there.</p><p className="mt-3">{promise}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={whatsappUrl(sent.text)} target="_blank" rel="noopener" className="btn btn-dark">Open WhatsApp again</a>
        <button type="button" className="btn" onClick={async () => { try { await navigator.clipboard.writeText(sent.text); setCopied("Order text copied."); } catch { setCopied("Copying is blocked in this browser. Please select the text below."); } }}>Copy order text</button>
        <a href={`tel:${site.phone.tel}`} className="btn">Call the store</a>
      </div>
      <p role="status" className="mt-3 min-h-7">{copied}</p>
      <details className="mt-4"><summary className="min-h-11 cursor-pointer">Show order text</summary><pre className="font-sans whitespace-pre-wrap break-words">{sent.text}</pre></details>
      <div className="mt-8 flex flex-wrap gap-x-8 border-t border-olive-500/60 pt-6">
        <Link href="/shop" className="btn btn-dark" onClick={() => { clear(); try { sessionStorage.removeItem(SENT); } catch {} }}>I’ve sent it</Link>
        <button type="button" className="min-h-11 underline underline-offset-4" onClick={leave}>Change my order</button>
      </div>
    </div>
  );
  if (!items.length) return <div className="min-h-[50svh]"><H>Nothing to check out yet.</H><p className="mb-6">Add something to your cart first.</p><Link href="/shop" className="btn btn-dark">Go to the shop</Link></div>;

  const summary = (
    <section aria-labelledby="sum" className="self-start bg-cream-200 p-6 lg:p-8">
      <h2 id="sum" className="mb-4 text-3xl">Your order</h2>
      <ul>{items.map((i) => <li key={i.slug + i.variantId} className="flex justify-between gap-4 border-t border-olive-500/60 py-3"><span>{i.product.name}<br /><span className="text-[0.9375rem]">{i.variant.label} × {i.qty}</span></span><span className="text-right">{priced(i.variant) ? inr(i.variant.price * i.qty) : "Price to confirm"}</span></li>)}</ul>
      <p className="flex justify-between gap-4 border-t border-olive-500/60 pt-4 font-semibold"><span>Subtotal</span><span className="text-right">{t.label}</span></p>
      <p className="mt-4 text-[0.9375rem]">{promise}</p>
      <Link href="/cart" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4">Edit cart</Link>
    </section>
  );

  if (order) {
    const d = order.details;
    return (
      <div><H>Check your order</H>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-lg [&_dd]:min-w-0 [&_dd]:break-words [&_dt]:font-semibold"><dt>Reference</dt><dd>{order.ref}</dd><dt>Name</dt><dd>{d.name}</dd><dt>Phone</dt><dd>{d.phone}</dd><dt>Method</dt><dd>{d.method === "delivery" ? "Delivery" : "Store pickup"}</dd>{d.method === "delivery" && <><dt>Address</dt><dd>{d.address}, PIN {d.pin}</dd></>}{d.note && <><dt>Note</dt><dd>{d.note}</dd></>}</dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappUrl(text)} target="_blank" rel="noopener" className="btn btn-dark" onClick={() => { const s = { ref: order.ref, text }; try { sessionStorage.setItem(SENT, JSON.stringify(s)); } catch {} setTimeout(() => setSent(s), 300); }}>Send order on WhatsApp</a>
              <button type="button" className="btn" onClick={() => setOrder(null)}>Edit details</button>
            </div>
          </div>{summary}
        </div>
      </div>
    );
  }
  return (
    <div><H>Checkout</H>
      <div className="grid gap-10 lg:grid-cols-2">
        <form noValidate className="space-y-5" onSubmit={handleSubmit((d) => setOrder({ ref: orderRef(), details: d }))}>
          <Field id="name" label="Name" error={e.name?.message}><input {...register("name")} {...aria("name", e.name?.message)} autoComplete="name" /></Field>
          <Field id="phone" label="Mobile number" error={e.phone?.message}><input {...register("phone")} {...aria("phone", e.phone?.message)} type="tel" inputMode="tel" autoComplete="tel" /></Field>
          <fieldset><legend className="mb-1 font-semibold">How would you like to get it?</legend>
            <div className="flex flex-wrap gap-2">{([["delivery", "Delivery"], ["pickup", "Store pickup"]] as const).map(([v, l]) => <label key={v} className="btn cursor-pointer has-checked:bg-olive-700 has-checked:text-cream-100 has-focus-visible:outline-2 has-focus-visible:outline-offset-3"><input type="radio" value={v} className="sr-only" {...register("method")} />{l}</label>)}</div>
          </fieldset>
          {watch("method") === "delivery" && <>
            <Field id="address" label="Delivery address" error={e.address?.message}><textarea rows={3} {...register("address")} {...aria("address", e.address?.message)} autoComplete="street-address" /></Field>
            <Field id="pin" label="PIN code" error={e.pin?.message}><input {...register("pin")} {...aria("pin", e.pin?.message)} inputMode="numeric" maxLength={6} autoComplete="postal-code" /></Field>
          </>}
          <Field id="note" label="Order note" optional error={e.note?.message}><textarea rows={2} {...register("note")} {...aria("note", e.note?.message)} /></Field>
          <button className="btn btn-dark w-full sm:w-auto">Review order</button>
        </form>{summary}
      </div>
    </div>
  );
}
