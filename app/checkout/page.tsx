import type { Metadata } from "next";
import Checkout from "@/components/Checkout";
export const metadata: Metadata = { title: "Checkout", robots: { index: false }, alternates: { canonical: "/checkout" } };
export default function CheckoutPage() { return <div className="page wrap"><Checkout /></div>; }
