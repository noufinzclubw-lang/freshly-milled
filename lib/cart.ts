import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = { slug: string; variantId: string; qty: number };
type Cart = {
  lines: CartLine[];
  add: (slug: string, variantId: string, qty?: number) => void;
  setQty: (slug: string, variantId: string, qty: number) => void;
  remove: (slug: string, variantId: string) => void;
  clear: () => void;
};

export const MAX_QTY = 99;
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n) || 1));
const same = (l: CartLine, s: string, v: string) => l.slug === s && l.variantId === v;

/** Prices are never stored; they are always read from /data/products.ts. */
export const useCart = create<Cart>()(
  persist(
    (set) => ({
      lines: [],
      add: (s, v, qty = 1) =>
        set(({ lines }) => ({
          lines: lines.some((l) => same(l, s, v))
            ? lines.map((l) => (same(l, s, v) ? { ...l, qty: clamp(l.qty + qty) } : l))
            : [...lines, { slug: s, variantId: v, qty: clamp(qty) }],
        })),
      setQty: (s, v, qty) => set(({ lines }) => ({ lines: lines.map((l) => (same(l, s, v) ? { ...l, qty: clamp(qty) } : l)) })),
      remove: (s, v) => set(({ lines }) => ({ lines: lines.filter((l) => !same(l, s, v)) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "freshly-milled-cart", version: 1, skipHydration: true }, // rehydrated in <Header> after mount
  ),
);

export const useCartCount = () => useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
