import Policy from "@/components/Policy";
import { meta } from "@/lib/seo";
export const metadata = meta("/terms", "Terms", "Terms for using the Freshly Milled website and ordering on WhatsApp.");
// DRAFT for client and legal review. Open terms: legal entity name, payment terms, cancellation, governing law.
export default function Page() { return <Policy path="/terms" title="Terms" parts={[
  ["Orders", ["This website helps you build an order and send it on WhatsApp. It does not take payments. An order is confirmed once our team replies with the price, availability and delivery charge, and you agree."]],
  ["Prices", ["Where a price is not shown, we will confirm it on WhatsApp. If a price shown here is wrong, we will tell you the correct one before you decide."]],
  ["Product information", ["Photos may show the raw ingredient and not the pack. Colour, size and texture can vary, as they do with natural products. Read the label on the pack for ingredients and allergens before use."]],
  ["Recipes", ["Recipes are for general guidance. Check that food is cooked through, and take care with ingredients that do not suit you."]],
  ["Content", ["The Freshly Milled name, logo and packaging artwork belong to their owner. Please ask before using them."]]]} />; }
