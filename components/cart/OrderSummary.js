"use client";
import { useCart } from "@/context/CartContext";
import { formatPKR, describeCustom } from "@/lib/utils";

export default function OrderSummary({ showItems = false, children }) {
  const { items, subtotal, delivery, total } = useCart();
  return (
    <aside className="rounded-2xl border border-rose/10 bg-white p-6 shadow-sm" aria-label="Order summary">
      <h2 className="mb-4 font-serif text-xl text-wine">Order Summary</h2>
      {showItems && (
        <ul className="mb-4 space-y-3 border-b border-rose/10 pb-4 text-sm">
          {items.map((i) => (
            <li key={i.key} className="flex justify-between gap-3">
              <span>{i.name} × {i.qty}{i.color && <span className="text-charcoal/60"> ({i.color})</span>}
                {i.custom && describeCustom(i.custom).map((l) => <span key={l} className="block text-xs text-charcoal/60">{l}</span>)}</span>
              <span>{formatPKR(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
      )}
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd>{delivery === 0 ? "Free" : formatPKR(delivery)}</dd></div>
        <div className="flex justify-between border-t border-rose/10 pt-3 text-lg font-semibold text-wine"><dt>Total</dt><dd>{formatPKR(total)}</dd></div>
      </dl>
      {children && <div className="mt-6 space-y-3">{children}</div>}
    </aside>
  );
}
