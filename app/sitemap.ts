import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { recipes } from "@/data/recipes";
import { site } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/shop", ...categories.map((c) => `/shop/${c.slug}`), ...products.map((p) => `/product/${p.slug}`), "/our-mill", "/recipes", ...recipes.map((r) => `/recipes/${r.slug}`), "/bulk-orders", "/contact", "/faq", "/shipping-returns", "/privacy", "/terms"].map((p) => ({ url: site.url + p }));
}
