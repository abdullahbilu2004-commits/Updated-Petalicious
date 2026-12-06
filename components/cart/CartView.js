"use client";
import { ArrowRight, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/cart/CartItem";
import OrderSummary from "@/components/cart/OrderSummary";
import EmptyCart from "@/components/cart/EmptyCart";
import LoadingState from "@/components/ui/LoadingState";
import Button from "@/components/ui/Button";

export default function CartView() {
  const { items, count, clearCart, ready } = useCart();
  if (!ready) return <LoadingState />;
  if (!items.length) return <EmptyCart />;
  return (
    <div className="container-p py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl text-wine">Your Cart <span className="text-lg text-charcoal/60">({count} items)</span></h1>
        <button onClick={clearCart} className="flex items-center gap-1.5 text-sm text-rose hover:underline"><Trash2 className="h-4 w-4" /> Clear Cart</button>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="space-y-4">{items.map((i) => <CartItem key={i.key} item={i} />)}</ul>
        <OrderSummary>
          <Button href="/checkout" className="w-full">Proceed to Checkout <ArrowRight className="h-4 w-4" /></Button>
          <Button href="/shop" variant="outline" className="w-full">Continue Shopping</Button>
        </OrderSummary>
      </div>
    </div>
  );
}
