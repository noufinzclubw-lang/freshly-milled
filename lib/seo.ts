import type { Metadata } from "next";
import { site } from "@/data/site";
export const meta = (path: string, title: string, description: string, image = "/og.jpg"): Metadata => ({
  title, description, alternates: { canonical: path },
  openGraph: { title: `${title} | ${site.name}`, description, url: path, siteName: site.name, locale: "en_IN", type: "website", images: [image] },
  twitter: { card: "summary_large_image" },
});
