import Policy from "@/components/Policy";
import { meta } from "@/lib/seo";
export const metadata = meta("/shipping-returns", "Shipping and returns", "How delivery, store pickup and order problems are handled at Freshly Milled, Pala.");
// DRAFT for client and legal review. Open terms: delivery areas, charges, times, couriers, return window, refund method.
export default function Page() { return <Policy path="/shipping-returns" title="Shipping & returns" parts={[
  ["Delivery", ["Send your order on WhatsApp with your full address and PIN code. Our team will reply to say whether we can deliver to you, what it costs and when to expect it.", "Your order is confirmed only after that reply."]],
  ["Store pickup", ["Choose “Store pickup” at checkout. Please wait for our message before you visit. The store is open Monday to Saturday, 9 AM to 8 PM."]],
  ["If something is wrong", ["If a pack is damaged, missing or not what you ordered, contact us as soon as you can with your order reference and a photo. Please keep the pack until we reply. We will look into it and agree the next step with you."]],
  ["Changing or cancelling", ["Message us on WhatsApp with your order reference as early as possible, and we will tell you what can be changed."]]]} />; }
