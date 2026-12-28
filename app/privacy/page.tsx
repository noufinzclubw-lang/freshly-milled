import Policy from "@/components/Policy";
import { meta } from "@/lib/seo";
export const metadata = meta("/privacy", "Privacy", "What information the Freshly Milled website uses, and why.");
// DRAFT for client and legal review. Open terms: grievance contact, retention period, analytics if added.
export default function Page() { return <Policy path="/privacy" title="Privacy" parts={[
  ["What stays on your device", ["Your cart is saved in your browser so that it is still there when you return. After you open WhatsApp from checkout, the order text is kept in that browser tab until you close it. You can remove both by clearing your browser data."]],
  ["What you send us", ["When you order or contact us, the details you type are placed in a WhatsApp message. We receive them only when you press send. WhatsApp handles that message under its own terms.", "If you send a bulk enquiry by email from this website, our email provider delivers the details to us."]],
  ["How we use it", ["We use your details to reply to you, prepare your order or quote, and arrange delivery or pickup."]],
  ["Google Maps", ["The map loads only when you ask for it. Google may then collect information under its own policy."]],
  ["Your choices", ["You can ask us what details we hold about you, and ask us to correct or delete them."]]]} />; }
