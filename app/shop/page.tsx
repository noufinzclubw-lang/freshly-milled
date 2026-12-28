import ShopShell from "@/components/ShopShell";
import { Crumbs } from "@/components/bits";
import { products } from "@/data/products";
import { meta } from "@/lib/seo";

export const metadata = meta("/shop", "Shop spices, flours and rice", "Shop Kashmiri chilli powder, turmeric, masalas, whole spices, puttu podi, matta rice, honey and ghee from a spice shop in Pala, Kerala.");
export default function Shop() {
  return <ShopShell items={products}><Crumbs items={[{ href: "/shop", label: "Shop" }]} /><h1 className="mb-10 text-hero">The whole range</h1></ShopShell>;
}
