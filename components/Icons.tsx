type P = { d: string; className?: string };
const Icon = ({ d, className = "size-6" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const make = (d: string) => function I({ className }: { className?: string }) { return <Icon d={d} className={className} />; };

export const SearchIcon = make("M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.3 15.3 20 20");
export const CartIcon = make("M5 8h14l-1.2 12H6.2L5 8ZM8.5 10.500V7a3.500 3.500 0 0 1 7 0v3.500");
export const MenuIcon = make("M4 8h16M4 16h16");
export const CloseIcon = make("m6 6 12 12M18 6 6 18");
export const ChevronIcon = make("m7 10 5 5 5-5");
export const HomeIcon = make("M4 11 12 4l8 7v9h-5.500v-6h-5v6H4v-9Z");
export const ShopIcon = make("M4 5h16v5H4V5ZM5 10v9h14v-9M4 14.500h16");
export const WhatsAppIcon = make("M4 20l1.200-4A8 8 0 1 1 8.300 19L4 20ZM9 8.500c-.6 2.800 3.200 6.700 6.200 6.200l.6-1.700-2-1-.9.900c-.9-.4-1.700-1.200-2.100-2.100l.9-.9-1-2L9 8.500Z");
