"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Star, ShoppingCart, Wand2, Truck, ShieldCheck, RotateCcw, Heart } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import ColorSelector from "@/components/ui/ColorSelector";
import QuantitySelector from "@/components/ui/QuantitySelector";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatPKR, cn } from "@/lib/utils";

export default function ProductDetail({ product: p }) {
  const router = useRouter();
  const { addItem, toggleWishlist, wishlist } = useCart();
  const [active, setActive] = useState(0);
  const [color, setColor] = useState(p.colors[0].name);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const liked = wishlist.includes(p.slug);
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const item = { slug: p.slug, name: p.name, price: p.price, image: p.image, color };
  const tabs = { description: "Description", info: "Additional Info", care: "Care" };

  return (
    <div className="container-p py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-charcoal/60">
        <Link href="/" className="hover:text-rose">Home</Link> / <Link href={`/shop?category=${p.category}`} className="capitalize hover:text-rose">{p.category.replace("-", " ")}</Link> / <span className="text-wine">{p.name}</span>
      </nav>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-blush">
            <SafeImage key={p.images[active] || "none"} src={p.images[active]} alt={`${p.name} – view ${active + 1}`} showCaption fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          {p.images.length > 1 && <div className="mt-4 grid grid-cols-4 gap-3">
            {p.images.map((src, i) => (
              <button key={src + i} onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`} className={cn("relative aspect-square overflow-hidden rounded-xl border-2", active === i ? "border-rose" : "border-transparent")}>
                <SafeImage src={src} alt={`${p.name} thumbnail ${i + 1}`} fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>}
        </div>
        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold text-wine sm:text-4xl">{p.name}</h1>
            <button onClick={() => toggleWishlist(p.slug)} aria-pressed={liked} aria-label="Toggle wishlist" className="rounded-full border border-rose/30 p-2.5 text-rose"><Heart className={cn("h-5 w-5", liked && "fill-rose")} /></button>
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {p.rating} <span className="text-charcoal/60">({p.reviews} reviews)</span></div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {p.customizable && <span className="text-sm text-charcoal/60">Starting from</span>}
            <span className="font-serif text-3xl font-semibold text-wine">{formatPKR(p.price)}</span>
            {p.oldPrice && <span className="text-charcoal/50 line-through">{formatPKR(p.oldPrice)}</span>}
            {discount > 0 && <span className="rounded bg-wine px-2 py-0.5 text-xs font-semibold text-white">{discount}% OFF</span>}
          </div>
          <p className="mt-4 leading-relaxed text-charcoal/80">{p.description}</p>
          {p.customizable && <p className="mt-2 text-sm text-rose">Every bag is made to order — add colours and embellishments in the customizer and the price updates live.</p>}
          <p className="mt-3 text-sm text-charcoal/60">Category: <span className="capitalize text-wine">{p.category.replace("-", " ")}</span> · Production time: {p.time}</p>
          <div className="mt-6"><p className="label">Colour: <span className="font-normal text-charcoal/70">{color}</span></p><ColorSelector colors={p.colors} value={color} onChange={setColor} /></div>
          <div className="mt-6"><p className="label">Quantity</p><QuantitySelector value={qty} onChange={setQty} /></div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Button onClick={() => addItem(item, qty)}><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
            <Button variant="dark" onClick={() => { addItem(item, qty); router.push("/checkout"); }}>Buy Now</Button>
            {p.customizable && <Button variant="outline" href={`/customize?design=${p.designId}`} className="sm:col-span-2"><Wand2 className="h-4 w-4" /> Customize Your Bag</Button>}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
            {[[Truck, "Free delivery over PKR 5,000"], [ShieldCheck, "Premium quality"], [RotateCcw, "Easy support"]].map(([I, t]) => (
              <div key={t} className="rounded-xl bg-blush/60 p-3"><I className="mx-auto mb-1 h-5 w-5 text-rose" />{t}</div>
            ))}
          </div>
        </div>
      </div>
      <section className="mt-12 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <div role="tablist" className="flex gap-6 border-b border-rose/15 text-sm font-medium">
          {Object.entries(tabs).map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("-mb-px border-b-2 pb-3", tab === k ? "border-rose text-wine" : "border-transparent text-charcoal/60")}>{l}</button>
          ))}
        </div>
        <div className="pt-5 text-sm leading-relaxed text-charcoal/80">
          {tab === "description" && <p>{p.description} Every piece is handcrafted with love by the Petalicious team, so small variations make each one unique.</p>}
          {tab === "info" && (
            <dl className="grid gap-3 sm:grid-cols-2">
              {[...p.specs, ["Material", p.material]].map(([k, v]) => <div key={k}><dt className="font-semibold text-wine">{k}</dt><dd className="capitalize-first">{v}</dd></div>)}
            </dl>
          )}
          {tab === "care" && <p>{p.care}</p>}
        </div>
      </section>
    </div>
  );
}
