import type { Metadata } from "next";
import { CartView } from "@/components/Cart";
export const metadata: Metadata = { title: "Your cart", robots: { index: false }, alternates: { canonical: "/cart" } };
export default function CartPage() { return <div className="page wrap"><div className="max-w-2xl"><h1 className="mb-8 text-5xl lg:text-7xl">Your cart</h1><CartView /></div></div>; }
