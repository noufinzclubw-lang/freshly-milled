"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart";
import { inr, priced, resolve, totals } from "@/lib/order";
import { useUI } from "@/lib/ui";
import { Stepper } from "./Buy";
import { CloseIcon } from "./Icons";
import { Photo } from "./bits";

export function CartView() {
  const { lines, setQty, remove, add } = useCart();
  const { removed, setRemoved } = useUI();
  const items = resolve(lines), t = totals(items), undone = removed && resolve([removed])[0];
  return (
    <div>
      <div role="status">
        {undone && <p className="mb-4 flex items-center justify-between gap-4 bg-cream-200 px-4 py-2">{undone.product.name} removed.<button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={() => { add(undone.slug, undone.variantId, undone.qty); setRemoved(null); }}>Undo</button></p>}
      </div>
      {!items.length ? (
        <div className="py-10"><p className="mb-6 font-display text-3xl">Your cart is empty.</p><Link href="/shop" className="btn btn-dark">Go to the shop</Link></div>
      ) : (
        <>
          <ul className="border-b border-olive-500/60">
            {items.map((i) => (
              <li key={i.slug + i.variantId} className="flex gap-4 border-t border-olive-500/60 py-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-sm"><Photo product={i.product} sizes="80px" /></div>
                <div className="min-w-0 flex-1">
                  <Link href={`/product/${i.slug}`} className="font-display text-xl leading-tight">{i.product.name}</Link>
                  <p className="text-[0.9375rem]">{i.variant.label}, {priced(i.variant) ? inr(i.variant.price * i.qty) : "price to confirm"}</p>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <Stepper qty={i.qty} set={(n) => setQty(i.slug, i.variantId, n)} name={i.product.name} />
                    <button type="button" aria-label={`Remove ${i.product.name}`} className="min-h-11 underline underline-offset-4" onClick={() => { remove(i.slug, i.variantId); setRemoved({ slug: i.slug, variantId: i.variantId, qty: i.qty }); }}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <dl className="flex justify-between gap-4 py-5 text-lg"><dt>Subtotal</dt><dd className="text-right font-semibold" data-testid="subtotal">{t.hasPriced ? inr(t.subtotal) : "To be confirmed"}</dd></dl>
          {t.unpriced > 0 && <p className="mb-5 text-[0.9375rem]">{t.hasPriced ? `The subtotal leaves out ${t.unpriced} ${t.unpriced === 1 ? "item that needs" : "items that need"} a price.` : "These items need a price."} We will confirm it on WhatsApp.</p>}
          <Link href="/checkout" className="btn btn-dark w-full">Checkout</Link>
          <div className="mt-3 flex flex-wrap justify-between gap-x-6">
            <Link href="/shop" className="inline-flex min-h-11 items-center underline underline-offset-4">Keep shopping</Link>
            <Link href="/bulk-orders?from=cart" className="inline-flex min-h-11 items-center underline underline-offset-4">Turn my cart into a bulk enquiry</Link>
          </div>
        </>
      )}
    </div>
  );
}

export function CartDrawer() {
  const { drawer, setDrawer } = useUI(), ref = useRef<HTMLDialogElement>(null), path = usePathname();
  useEffect(() => { const d = ref.current; if (!d) return; if (drawer && !d.open) d.showModal(); if (!drawer && d.open) d.close(); }, [drawer]);
  useEffect(() => { setDrawer(false); }, [path, setDrawer]);
  return (
    <dialog ref={ref} className="drawer bg-cream-100 text-olive-950" aria-labelledby="drawer-title" data-lenis-prevent onClose={() => setDrawer(false)}
      onClick={(e) => { if (e.target === ref.current || (e.target as HTMLElement).closest("a")) setDrawer(false); }}>
      <div className="min-h-full p-5 sm:p-8">
        <div className="mb-4 flex items-center justify-between"><h2 id="drawer-title" className="text-3xl">Your cart</h2><button type="button" className="-mr-2.5 grid size-11 place-items-center" aria-label="Close cart" onClick={() => setDrawer(false)}><CloseIcon /></button></div>
        {drawer && <CartView />}
      </div>
    </dialog>
  );
}
