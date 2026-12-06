"use client";
import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import LoadingState from "@/components/ui/LoadingState";
import { formatPKR } from "@/lib/utils";

export default function OrderSuccess() {
  const [order, setOrder] = useState(undefined);
  useEffect(() => { try { setOrder(JSON.parse(localStorage.getItem("petalicious-last-order"))); } catch { setOrder(null); } }, []);
  if (order === undefined) return <LoadingState />;
  return (
    <div className="container-p flex min-h-[60vh] items-center justify-center py-12">
      <div className="w-full max-w-lg rounded-3xl bg-gradient-to-b from-blush to-white p-8 text-center shadow-soft sm:p-12">
        <CheckCircle className="mx-auto h-20 w-20 animate-pop text-wine" strokeWidth={1.25} />
        <h1 className="mt-5 text-4xl text-wine">Thank You for Your Order!</h1>
        <p className="mt-2 text-charcoal/70">Your order has been placed successfully.</p>
        {order && (
          <dl className="mt-6 space-y-2 rounded-2xl bg-white p-5 text-left text-sm">
            <div className="flex justify-between"><dt className="text-charcoal/60">Order reference</dt><dd className="font-semibold">{order.ref}</dd></div>
            <div className="flex justify-between"><dt className="text-charcoal/60">Payment method</dt><dd>{order.method}</dd></div>
            <div className="flex justify-between"><dt className="text-charcoal/60">Order total</dt><dd className="font-semibold text-wine">{formatPKR(order.total)}</dd></div>
          </dl>
        )}
        <p className="mt-4 text-xs text-charcoal/50">Demo order — sample reference only.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button href="/shop">Continue Shopping</Button>
          <Button href="/" variant="outline">Return to Home</Button>
        </div>
      </div>
    </div>
  );
}
