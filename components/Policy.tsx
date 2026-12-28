import Link from "next/link";
import { site } from "@/data/site";
import { Crumbs } from "./bits";
export default function Policy({ path, title, parts }: { path: string; title: string; parts: [string, string[]][] }) {
  return <div className="page wrap prose"><Crumbs items={[{ href: path, label: title }]} /><h1 className="mb-8 text-5xl lg:text-7xl">{title}</h1>{parts.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</section>)}<h2>Questions?</h2><p>Call <a className="underline" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>, or see our <Link className="underline" href="/contact">contact page</Link> and <Link className="underline" href="/faq">FAQ</Link>.</p></div>;
}
