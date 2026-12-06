"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search, ShoppingCart, Heart, Menu, X, UserRound, ChevronDown } from "lucide-react";
import Logo from "@/components/layout/Logo";
import { categories } from "@/data/categories";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/customize", label: "Customize" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, wishlist } = useCart();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [catOpen, setCatOpen] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
    setSearchOpen(false); setOpen(false);
  };
  const active = (h) => (h === "/" ? pathname === "/" : pathname.startsWith(h));
  const iconBtn = "relative flex h-10 w-10 items-center justify-center rounded-full text-wine transition hover:bg-blush";

  return (
    <header className="sticky top-0 z-50 border-b border-rose/10 bg-ivory/95 backdrop-blur">
      <div className="container-p flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {links.slice(0, 2).map((l) => <NavLink key={l.href} {...l} active={active(l.href)} />)}
          <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
            <button className="flex items-center gap-1 text-sm font-medium text-charcoal hover:text-rose" aria-expanded={catOpen} onClick={() => setCatOpen((v) => !v)}>
              Categories <ChevronDown className="h-4 w-4" />
            </button>
            {catOpen && (
              <div className="absolute left-0 top-full w-60 pt-2">
                <ul className="rounded-2xl border border-rose/10 bg-white p-2 shadow-soft">
                  {categories.map((c) => (
                    <li key={c.slug}><Link onClick={() => setCatOpen(false)} href={`/shop?category=${c.slug}`} className="block rounded-lg px-3 py-2 text-sm hover:bg-blush hover:text-wine">{c.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {links.slice(2).map((l) => <NavLink key={l.href} {...l} active={active(l.href)} />)}
        </nav>
        <div className="flex items-center gap-1">
          <button className={iconBtn} aria-label="Search" onClick={() => setSearchOpen((v) => !v)}><Search className="h-5 w-5" /></button>
          <Link href="/shop?wishlist=1" className={cn(iconBtn, "hidden sm:flex")} aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[10px] text-white">{wishlist.length}</span>}
          </Link>
          <Link href="/contact" className={cn(iconBtn, "hidden sm:flex")} aria-label="Account and help"><UserRound className="h-5 w-5" /></Link>
          <Link href="/cart" className={iconBtn} aria-label={`Cart, ${count} items`}>
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[10px] text-white">{count}</span>}
          </Link>
          <button className={cn(iconBtn, "lg:hidden")} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {searchOpen && (
        <form onSubmit={submit} className="container-p pb-3" role="search">
          <div className="flex items-center gap-2 rounded-full border border-rose/30 bg-white px-4">
            <Search className="h-4 w-4 text-rose" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search velvet bags, bouquets, gifts…" className="h-11 flex-1 bg-transparent text-sm outline-none" aria-label="Search products" />
            <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X className="h-4 w-4" /></button>
          </div>
        </form>
      )}
      {open && (
        <nav className="border-t border-rose/10 bg-ivory lg:hidden" aria-label="Mobile">
          <ul className="container-p grid gap-1 py-3">
            {links.map((l) => (
              <li key={l.href}><Link onClick={() => setOpen(false)} href={l.href} className={cn("block rounded-lg px-3 py-3 text-sm font-medium", active(l.href) ? "bg-blush text-wine" : "text-charcoal")}>{l.label}</Link></li>
            ))}
            <li className="px-3 pt-2 text-xs font-semibold uppercase tracking-wide text-rose">Categories</li>
            {categories.map((c) => (
              <li key={c.slug}><Link onClick={() => setOpen(false)} href={`/shop?category=${c.slug}`} className="block rounded-lg px-3 py-2 text-sm text-charcoal/80">{c.name}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function NavLink({ href, label, active }) {
  return (
    <Link href={href} className={cn("border-b-2 py-1 text-sm font-medium transition", active ? "border-rose text-wine" : "border-transparent text-charcoal hover:text-rose")}>{label}</Link>
  );
}
