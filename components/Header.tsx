"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/products";
import { nav, site, whatsappUrl } from "@/data/site";
import { useCart, useCartCount } from "@/lib/cart";
import { useUI } from "@/lib/ui";
import Logo from "./Logo";
import { CartIcon, ChevronIcon, CloseIcon, HomeIcon, MenuIcon, SearchIcon, ShopIcon, WhatsAppIcon } from "./Icons";

const iconBtn = "relative grid size-11 place-items-center";

function Count({ n, className = "" }: { n: number; className?: string }) {
  if (!n) return null;
  return <span aria-hidden="true" className={`absolute grid h-5 min-w-5 place-items-center rounded-full bg-turmeric px-1 text-xs font-bold text-olive-950 ${className}`}>{n > 99 ? "99+" : n}</span>;
}

export default function Header() {
  const path = usePathname();
  const count = useCartCount();
  const [overHero, setOverHero] = useState(path === "/");
  const [shopOpen, setShopOpen] = useState(false);
  const setDrawer = useUI((s) => s.setDrawer);
  const openCart = (e: React.MouseEvent) => { if (path !== "/cart" && path !== "/checkout" && !e.metaKey && !e.ctrlKey) { e.preventDefault(); setDrawer(true); } };
  const menu = useRef<HTMLDialogElement>(null);
  const shopBtn = useRef<HTMLButtonElement>(null);
  const cartLabel = `Cart, ${count} ${count === 1 ? "item" : "items"}`;
  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" as const : undefined);

  useEffect(() => { void useCart.persist.rehydrate(); }, []);

  // Transparent only while a [data-hero] element sits under the header.
  useEffect(() => {
    setShopOpen(false);
    menu.current?.close();
    const hero = document.querySelector("[data-hero]");
    if (!hero) { setOverHero(false); return; }
    const update = () => setOverHero(hero.getBoundingClientRect().bottom > 72);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [path]);

  const solid = !overHero || shopOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 text-cream-100 transition-colors duration-500 ${solid ? "bg-olive-900" : "bg-transparent"}`}
        onKeyDown={(e) => { if (e.key === "Escape" && shopOpen) { setShopOpen(false); shopBtn.current?.focus(); } }}
        onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setShopOpen(false); }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") setShopOpen(false); }}
      >
        <div className="wrap grid h-(--header-h) grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <Logo className="justify-self-start" />

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            <div className="flex items-center" onPointerEnter={(e) => { if (e.pointerType === "mouse") setShopOpen(true); }}>
              <Link href="/shop" className="link-line py-2" aria-current={current("/shop")} onClick={() => setShopOpen(false)}>Shop</Link>
              <button ref={shopBtn} type="button" className="grid h-11 w-8 place-items-center" aria-expanded={shopOpen} aria-controls="shop-panel" aria-label="Show shop categories" onClick={() => setShopOpen((o) => !o)}>
                <ChevronIcon className={`size-5 transition-transform duration-500 ${shopOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
            {nav.map((n) => <Link key={n.href} href={n.href} className="link-line py-2" aria-current={current(n.href)} onPointerEnter={() => setShopOpen(false)}>{n.label}</Link>)}
          </nav>

          <div className="-mr-2.5 flex items-center justify-self-end">
            <Link href="/shop#search" className={iconBtn} aria-label="Search products"><SearchIcon /></Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener" className={`${iconBtn} max-lg:hidden`} aria-label="Message us on WhatsApp (opens in a new tab)"><WhatsAppIcon /></a>
            <Link href="/cart" onClick={openCart} className={`${iconBtn} max-lg:hidden`} aria-label={cartLabel}><CartIcon /><Count n={count} className="top-0 right-0" /></Link>
            <button type="button" className={`${iconBtn} lg:hidden`} aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><MenuIcon /></button>
          </div>
        </div>

        {/* Shop panel */}
        <div id="shop-panel" hidden={!shopOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-olive-500/50 bg-olive-900">
          <div className="wrap grid grid-cols-[1fr_3fr] gap-12 py-10">
            <div className="flex flex-col items-start justify-between gap-8">
              <p className="font-display text-4xl leading-tight">Seven shelves, one mill.</p>
              <Link href="/shop" onClick={() => setShopOpen(false)} className="btn bg-cream-100 text-olive-950 hover:bg-cream-200">Shop all</Link>
            </div>
            <ul className="grid grid-cols-2 gap-x-12 xl:grid-cols-3">
              {categories.map((c) => (
                <li key={c.slug} className="border-t border-olive-500/50">
                  <Link href={`/shop/${c.slug}`} onClick={() => setShopOpen(false)} className="group flex gap-4 py-5">
                    {c.image
                      ? <Image src={c.image} alt="" width={64} height={64} className="size-16 shrink-0 rounded-sm object-cover" />
                      : <span aria-hidden="true" className="w-1.5 shrink-0 origin-bottom transition-transform duration-700 ease-weighted group-hover:scale-y-110" style={{ background: c.accent }} />}
                    <span>
                      <span className="block font-display text-xl leading-snug">{c.name}</span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-cream-200/85">{c.blurb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* Mobile menu: native modal dialog gives the focus trap and Escape */}
      <dialog ref={menu} className="menu bg-olive-950 text-cream-100" aria-label="Menu" data-lenis-prevent onClick={(e) => { if ((e.target as HTMLElement).closest("a")) menu.current?.close(); }}>
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-(--header-h) shrink-0 items-center justify-between">
            <Logo />
            <button type="button" className={`${iconBtn} -mr-2.5`} aria-label="Close menu" onClick={() => menu.current?.close()}><CloseIcon /></button>
          </div>
          <nav aria-label="Mobile" className="wrap flex-1 py-6">
            <Link href="/shop" className="block py-2 font-display text-4xl">Shop</Link>
            <ul className="mt-2 mb-6 border-b border-olive-500/50">
              {categories.map((c) => (
                <li key={c.slug} className="border-t border-olive-500/50">
                  <Link href={`/shop/${c.slug}`} className="flex min-h-12 items-center gap-4 py-2">
                    <span aria-hidden="true" className="h-5 w-1.5" style={{ background: c.accent }} />{c.name}
                  </Link>
                </li>
              ))}
            </ul>
            {nav.map((n) => <Link key={n.href} href={n.href} aria-current={current(n.href)} className="block py-2 font-display text-3xl">{n.label}</Link>)}
          </nav>
          <p className="wrap pb-8"><a href={`tel:${site.phone.tel}`} className="inline-flex min-h-11 items-center underline underline-offset-4">Call {site.phone.display}</a></p>
        </div>
      </dialog>

      {/* Mobile bottom bar */}
      <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-30 h-(--bar-h) border-t border-olive-500/50 bg-olive-950 pb-[env(safe-area-inset-bottom)] text-cream-100 lg:hidden">
        <ul className="grid h-full grid-cols-4 text-[0.8125rem]">
          {[
            { href: "/", label: "Home", I: HomeIcon, active: path === "/" },
            { href: "/shop", label: "Shop", I: ShopIcon, active: !!current("/shop") },
            { href: "/cart", label: "Cart", I: CartIcon, active: !!current("/cart") },
          ].map(({ href, label, I, active }) => (
            <li key={href}>
              <Link href={href} onClick={href === "/cart" ? openCart : undefined} aria-current={active ? "page" : undefined} aria-label={href === "/cart" ? cartLabel : undefined} className="flex h-full flex-col items-center justify-center gap-0.5 aria-[current=page]:shadow-[inset_0_2px_0_var(--color-turmeric)]">
                <span className="relative"><I />{href === "/cart" && <Count n={count} className="-top-1.5 -right-3" />}</span>{label}
              </Link>
            </li>
          ))}
          <li><a href={whatsappUrl()} target="_blank" rel="noopener" className="flex h-full flex-col items-center justify-center gap-0.5"><WhatsAppIcon />WhatsApp</a></li>
        </ul>
      </nav>
    </>
  );
}
