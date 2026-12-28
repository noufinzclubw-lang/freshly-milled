"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { products } from "@/data/products";
import { whatsappUrl } from "@/data/site";
import { useCart } from "@/lib/cart";
import { resolve } from "@/lib/order";
import { bulkMessage, bulkSchema, businessTypes, type Bulk, type BulkInput } from "@/lib/schemas";
import { Field, aria } from "./Field";

export default function BulkForm({ preselect, fromCart, emailOn }: { preselect?: string; fromCart: boolean; emailOn: boolean }) {
  const { register, control, handleSubmit, getValues, formState: { errors: e, isSubmitting } } = useForm<BulkInput, unknown, Bulk>({
    resolver: zodResolver(bulkSchema),
    defaultValues: { items: preselect ? [{ name: preselect, qty: "", unit: "kg" }] : [], frequency: "One-time", email: "", date: "", website: "", consent: false as unknown as true },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const [q, setQ] = useState(""), [fail, setFail] = useState(""), [done, setDone] = useState(false), [wa, setWa] = useState("");
  const lines = useCart((s) => s.lines), cart = resolve(lines);
  const has = (n: string) => getValues("items").some((i) => i.name === n);
  const importCart = () => cart.forEach((i) => { if (!has(i.product.name)) append({ name: i.product.name, qty: i.qty, unit: "packs" }, { shouldFocus: false }); });
  useEffect(() => { if (fromCart && cart.length) importCart(); /* once the saved cart has loaded */ }, [fromCart, cart.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const matches = products.filter((p) => !fields.some((f) => f.name === p.name) && p.name.toLowerCase().includes(q.trim().toLowerCase()));
  const viaWhatsApp = handleSubmit((d) => { const u = whatsappUrl(bulkMessage(d)); setWa(u); window.open(u, "_blank", "noopener"); });
  const viaEmail = handleSubmit(async (d) => {
    setFail("");
    try {
      const r = await fetch("/api/bulk-enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => null);
      if (r.ok && j?.ok) setDone(true); else setFail(j?.error ?? "The enquiry could not be sent. Please try again, or use WhatsApp.");
    } catch { setFail("You seem to be offline. Your details are still here, so please try again."); }
  });

  if (done) return <div role="status" className="bg-cream-200 p-8"><p className="font-display text-4xl">Your enquiry has been sent.</p><p className="my-5">Our team will reply using the phone number or email you gave.</p><Link href="/shop" className="btn btn-dark">Back to the shop</Link></div>;
  const f = (n: keyof BulkInput) => ({ ...register(n), ...aria(n, e[n]?.message as string | undefined) });
  const err = (n: keyof BulkInput) => e[n]?.message as string | undefined;
  return (
    <form noValidate onSubmit={emailOn ? viaEmail : viaWhatsApp} className="grid gap-5 sm:grid-cols-2">
      <Field id="name" label="Name" error={err("name")}><input {...f("name")} autoComplete="name" /></Field>
      <Field id="business" label="Business name" error={err("business")}><input {...f("business")} autoComplete="organization" /></Field>
      <Field id="businessType" label="Business type" error={err("businessType")}><select {...f("businessType")} defaultValue=""><option value="" disabled>Choose one</option>{businessTypes.map((b) => <option key={b}>{b}</option>)}</select></Field>
      <Field id="phone" label="Mobile number" error={err("phone")}><input {...f("phone")} type="tel" autoComplete="tel" /></Field>
      <Field id="email" label="Email" optional error={err("email")} className="sm:col-span-2"><input {...f("email")} type="email" autoComplete="email" /></Field>
      <Field id="city" label="City or town" error={err("city")}><input {...f("city")} autoComplete="address-level2" /></Field>
      <Field id="pin" label="PIN code" error={err("pin")}><input {...f("pin")} inputMode="numeric" maxLength={6} autoComplete="postal-code" /></Field>

      <fieldset className="border-t border-olive-500/60 pt-5 sm:col-span-2">
        <legend className="sr-only">Products</legend>
        <h3 className="mb-3 text-2xl">Products</h3>
        {cart.length > 0 && <button type="button" className="btn mb-4" onClick={importCart}>Add everything from my cart</button>}
        <ul className="mb-4">
          {fields.map((x, i) => { const qe = e.items?.[i]?.qty?.message; return (
            <li key={x.id} className="grid grid-cols-[1fr_1fr_auto] items-center gap-x-3 gap-y-2 border-t border-olive-500/60 py-3 sm:grid-cols-[2fr_1fr_1fr_auto]">
              <span className="font-semibold max-sm:col-span-3">{x.name}</span>
              <input {...register(`items.${i}.qty`)} {...aria(`qty${i}`, qe)} aria-label={`Quantity of ${x.name}`} inputMode="decimal" placeholder="Quantity" />
              <select {...register(`items.${i}.unit`)} className="field" aria-label={`Unit for ${x.name}`}><option>kg</option><option>packs</option></select>
              <button type="button" className="min-h-11 underline underline-offset-4" aria-label={`Remove ${x.name}`} onClick={() => remove(i)}>Remove</button>
              {qe && <p id={`qty${i}-err`} className="col-span-full font-semibold text-chilli">{qe}</p>}
            </li>); })}
        </ul>
        <Field id="find" label="Find products to add"><input id="find" type="search" className="field" value={q} onChange={(ev) => setQ(ev.target.value)} onKeyDown={(ev) => { if (ev.key === "Enter") { ev.preventDefault(); if (q && matches[0]) { append({ name: matches[0].name, qty: "", unit: "kg" }); setQ(""); } } }} /></Field>
        <ul className="mt-3 flex max-h-44 flex-wrap gap-2 overflow-y-auto p-1" data-lenis-prevent>{matches.map((p) => <li key={p.slug}><button type="button" className="min-h-11 rounded-sm border border-olive-500 px-3 text-[0.9375rem] hover:bg-olive-700 hover:text-cream-100" onClick={() => append({ name: p.name, qty: "", unit: "kg" })}>+ {p.name}</button></li>)}</ul>
        {!matches.length && <p>No match. Describe it in the message instead.</p>}
        {(e.items?.message || e.items?.root?.message) && <p role="alert" className="mt-2 font-semibold text-chilli">{e.items.message ?? e.items.root?.message}</p>}
      </fieldset>

      <Field id="frequency" label="One-time or recurring"><select {...f("frequency")}><option>One-time</option><option>Recurring</option></select></Field>
      <Field id="date" label="Date needed" optional error={err("date")}><input {...f("date")} type="date" /></Field>
      <Field id="message" label="Message" optional error={err("message")} className="sm:col-span-2"><textarea rows={4} {...f("message")} /></Field>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label></div>
      <div className="sm:col-span-2">
        <label className="flex min-h-11 items-center gap-3"><input type="checkbox" {...register("consent")} aria-invalid={!!e.consent} aria-describedby={e.consent ? "consent-err" : undefined} className="size-6 shrink-0 accent-olive-700" />You may contact me by phone, WhatsApp or email about this enquiry.</label>
        {e.consent && <p id="consent-err" className="font-semibold text-chilli">{e.consent.message}</p>}
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        {emailOn && <button disabled={isSubmitting} className="btn btn-dark disabled:opacity-60">{isSubmitting ? "Sending…" : "Send enquiry"}</button>}
        <button type={emailOn ? "button" : "submit"} onClick={emailOn ? viaWhatsApp : undefined} className={`btn ${emailOn ? "" : "btn-dark"}`}>Send on WhatsApp</button>
      </div>
      <div role="status" className="sm:col-span-2">{fail && <p className="font-semibold text-chilli">{fail}</p>}{wa && <p>WhatsApp should have opened with your enquiry. Press send there so that we get it. <a href={wa} target="_blank" rel="noopener" className="underline underline-offset-4">Open WhatsApp again</a></p>}</div>
    </form>
  );
}
