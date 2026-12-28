import { getProduct, type Product, type Variant } from "@/data/products";
import type { CartLine } from "./cart";

export type Item = CartLine & { product: Product; variant: Variant };
export const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
export const priced = (v: Variant): v is Variant & { price: number } => typeof v.price === "number" && v.price > 0;

/** Joins cart lines to live product data; lines whose product or pack no longer exists are dropped. */
export const resolve = (lines: CartLine[]): Item[] =>
  lines.flatMap((l) => {
    const product = getProduct(l.slug), variant = product?.variants.find((v) => v.id === l.variantId);
    return product && variant ? [{ ...l, product, variant }] : [];
  });

export function totals(items: Item[]) {
  const withPrice = items.filter((i) => priced(i.variant));
  const subtotal = withPrice.reduce((n, i) => n + (i.variant.price ?? 0) * i.qty, 0);
  const unpriced = items.length - withPrice.length;
  const label = !withPrice.length ? "To be confirmed" : unpriced ? `${inr(subtotal)} + ${unpriced} ${unpriced === 1 ? "item" : "items"} to be confirmed` : inr(subtotal);
  return { subtotal, unpriced, hasPriced: withPrice.length > 0, label };
}

export const orderRef = (d = new Date()) => {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "2-digit", month: "2-digit", day: "2-digit" }).format(d).replace(/\D/g, "");
  return `FM-${day}-${1000 + Math.floor(Math.random() * 9000)}`;
};

export type OrderDetails = { name: string; phone: string; method: "delivery" | "pickup"; address?: string; pin?: string; note?: string };
const LIMIT = 1800;
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export function orderMessage(items: Item[], d: OrderDetails, ref: string, limit = LIMIT) {
  const linePrice = (i: Item) => (priced(i.variant) ? inr(i.variant.price * i.qty) : "Price to confirm");
  const formats: ((i: Item, n: number) => string)[] = [
    (i, n) => `${n + 1}. ${i.product.name} | ${i.variant.label} × ${i.qty} | ${linePrice(i)}`,
    (i, n) => `${n + 1}. ${i.product.name} | ${i.variant.label} × ${i.qty}`,
    (i, n) => `${n + 1}. ${cut(i.product.name, 20)} | ${cut(i.variant.label, 10)} × ${i.qty}`,
    (i, n) => `${n + 1}. ${cut(i.product.name, 14)} × ${i.qty}`,
  ];
  const wrap = (rows: string[]) => [
    "*New order: Freshly Milled website*", `Order ref: ${ref}`, "", ...rows, "", `Subtotal: ${totals(items).label}`, "",
    `Name: ${d.name}`, `Phone: ${d.phone}`, `Delivery / Pickup: ${d.method === "delivery" ? "Delivery" : "Store pickup"}`,
    ...(d.method === "delivery" ? [`Address: ${d.address}, PIN ${d.pin}`] : []), ...(d.note ? [`Note: ${d.note}`] : []),
  ].join("\n");
  for (const f of formats) { const m = wrap(items.map(f)); if (m.length <= limit) return m; }
  // Last resort: list as many as fit and say how many are left. Customer details are never cut.
  const rows = items.map(formats[3]);
  let keep = rows.length;
  while (keep > 0 && wrap([...rows.slice(0, keep), `+ ${rows.length - keep} more items, please ask me`]).length > limit) keep--;
  return wrap([...rows.slice(0, keep), `+ ${rows.length - keep} more items, please ask me`]);
}
