"use client";
import Link from "next/link";
import { Heart, Star, ShoppingCart, Eye } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { useCart } from "@/context/CartContext";
import { formatPKR, cn } from "@/lib/utils";

export default function ProductCard({ product: p, priority = false }) {
  const { addItem, toggleWishlist, wishlist } = useCart();
  const liked = wishlist.includes(p.slug);
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-rose/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-square overflow-hidden bg-blush">
        <Link href={`/products/${p.slug}`} aria-label={`View ${p.name}`}>
          <SafeImage src={p.image} alt={p.name} showCaption fill priority={priority} sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        {discount > 0 && <span className="absolute left-3 top-3 rounded-full bg-wine px-2 py-0.5 text-[11px] font-semibold text-white">{discount}% OFF</span>}
        <button onClick={() => toggleWishlist(p.slug)} aria-pressed={liked} aria-label={liked ? "Remove from wishlist" : "Add to wishlist"} className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-rose shadow transition hover:scale-110">
          <Heart className={cn("h-4 w-4", liked && "fill-rose")} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif text-base font-semibold text-wine sm:text-lg"><Link href={`/products/${p.slug}`}>{p.name}</Link></h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-charcoal/70">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {p.rating} <span>({p.reviews})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          {p.customizable && <span className="text-xs text-charcoal/60">From</span>}
          <span className="font-semibold text-charcoal">{formatPKR(p.price)}</span>
          {p.oldPrice && <span className="text-xs text-charcoal/50 line-through">{formatPKR(p.oldPrice)}</span>}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button onClick={() => addItem({ slug: p.slug, name: p.name, price: p.price, image: p.image, color: p.colors[0].name })} className="flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-rose px-2 text-xs font-semibold text-white transition hover:bg-wine">
            <ShoppingCart className="h-3.5 w-3.5" /> Add to Cart
          </button>
          <Link href={`/products/${p.slug}`} className="flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-rose px-2 text-xs font-semibold text-rose transition hover:bg-blush">
            <Eye className="h-3.5 w-3.5" /> Details
          </Link>
        </div>
      </div>
    </article>
  );
}
