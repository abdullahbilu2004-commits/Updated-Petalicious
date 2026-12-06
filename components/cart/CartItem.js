"use client";
import Link from "next/link";
import { X } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import QuantitySelector from "@/components/ui/QuantitySelector";
import { useCart } from "@/context/CartContext";
import { formatPKR, describeCustom } from "@/lib/utils";

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();
  const c = item.custom;
  return (
    <li className="flex gap-4 rounded-2xl border border-rose/10 bg-white p-4">
      <Link href={item.custom ? "/customize" : `/products/${item.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-blush sm:h-28 sm:w-28">
        <SafeImage src={item.image} alt={item.name} fill sizes="112px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-serif text-lg text-wine">{item.name}</h3>
            <p className="text-sm text-charcoal/60">{formatPKR(item.price)}{item.color && !c && ` · ${item.color}`}</p>
          </div>
          <button onClick={() => removeItem(item.key)} aria-label={`Remove ${item.name}`} className="rounded-full p-1.5 text-charcoal/50 hover:bg-blush hover:text-rose"><X className="h-4 w-4" /></button>
        </div>
        {c && (
          <ul className="mt-1 space-y-0.5 text-xs text-charcoal/60">
            {describeCustom(c).map((l) => <li key={l}>{l}</li>)}
          </ul>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantitySelector value={item.qty} onChange={(q) => updateQty(item.key, q)} />
          <span className="font-semibold text-wine">{formatPKR(item.price * item.qty)}</span>
        </div>
      </div>
    </li>
  );
}
