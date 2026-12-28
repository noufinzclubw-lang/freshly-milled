import { z } from "zod";
const mobile = z.string().transform((s) => s.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "")).pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"));
const pin = z.string().trim().regex(/^[1-9]\d{5}$/, "Enter a 6-digit PIN code");
const text = (max: number, msg: string) => z.string().trim().min(2, msg).max(max, `Keep this under ${max} characters`);

export const checkoutSchema = z.object({
  name: text(80, "Enter your name"), phone: mobile, method: z.enum(["delivery", "pickup"]),
  address: z.string().trim().max(400, "Keep this under 400 characters").optional(), pin: z.string().trim().optional(),
  note: z.string().trim().max(400, "Keep this under 400 characters").optional(),
}).superRefine((v, c) => {
  if (v.method !== "delivery") return;
  if ((v.address ?? "").length < 8) c.addIssue({ code: "custom", path: ["address"], message: "Enter your full delivery address" });
  if (!pin.safeParse(v.pin ?? "").success) c.addIssue({ code: "custom", path: ["pin"], message: "Enter a 6-digit PIN code" });
});

export const businessTypes = ["Retail shop", "Restaurant or hotel", "Caterer", "Gifting or event", "Other"] as const;
export const bulkSchema = z.object({
  name: text(80, "Enter your name"), business: text(120, "Enter your business name"),
  businessType: z.enum(businessTypes, "Choose a business type"), phone: mobile,
  email: z.union([z.literal(""), z.email("Enter a valid email address")]).optional(),
  city: text(80, "Enter your city or town"), pin,
  items: z.array(z.object({ name: z.string().min(1).max(80), qty: z.coerce.number("Enter a quantity").positive("Enter a quantity").max(100000), unit: z.enum(["kg", "packs"]) })).min(1, "Choose at least one product").max(60),
  frequency: z.enum(["One-time", "Recurring"]), date: z.union([z.literal(""), z.iso.date("Enter a valid date")]).optional(),
  message: z.string().trim().max(1000, "Keep this under 1000 characters").optional(),
  consent: z.literal(true, "Please agree so that we can contact you"),
  website: z.string().max(200).optional(), // honeypot
});
export type BulkInput = z.input<typeof bulkSchema>;
export type Bulk = z.output<typeof bulkSchema>;

export const bulkMessage = (b: Bulk) => [
  "*Bulk enquiry: Freshly Milled website*", "", ...b.items.map((i, n) => `${n + 1}. ${i.name}: ${i.qty} ${i.unit}`), "",
  `Order type: ${b.frequency}`, ...(b.date ? [`Needed by: ${b.date}`] : []), "", `Name: ${b.name}`, `Business: ${b.business} (${b.businessType})`,
  `Phone: ${b.phone}`, ...(b.email ? [`Email: ${b.email}`] : []), `City: ${b.city}, PIN ${b.pin}`, ...(b.message ? [`Message: ${b.message}`] : []),
].join("\n");
