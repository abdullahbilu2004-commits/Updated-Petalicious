"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Banknote, CreditCard, Lock, CheckCircle, Loader2, Info } from "lucide-react";
import { useCart } from "@/context/CartContext";
import OrderSummary from "@/components/cart/OrderSummary";
import EmptyCart from "@/components/cart/EmptyCart";
import LoadingState from "@/components/ui/LoadingState";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const digits = (s) => s.replace(/\D/g, "");

export default function PaymentMethod() {
  const router = useRouter();
  const { items, total, subtotal, delivery, clearCart, ready } = useCart();
  const [method, setMethod] = useState("cod");
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    try { setCustomer(JSON.parse(sessionStorage.getItem("petalicious-checkout"))); } catch {}
  }, []);

  if (!ready) return <LoadingState />;
  if (!items.length && !busy) return <EmptyCart />;

  const onNumber = (e) => setCard((c) => ({ ...c, number: digits(e.target.value).slice(0, 16).replace(/(.{4})/g, "$1 ").trim() }));
  const onExpiry = (e) => { const d = digits(e.target.value).slice(0, 4); setCard((c) => ({ ...c, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d })); };

  const validateCard = () => {
    const er = {};
    if (card.name.trim().length < 3) er.name = "Enter the cardholder name.";
    if (digits(card.number).length !== 16) er.number = "Card number must be 16 digits.";
    const m = Number(card.expiry.slice(0, 2));
    if (!/^\d{2}\/\d{2}$/.test(card.expiry) || m < 1 || m > 12) er.expiry = "Use MM/YY.";
    if (!/^\d{3,4}$/.test(card.cvv)) er.cvv = "3–4 digits.";
    return er;
  };

  const place = (e) => {
    e.preventDefault();
    if (!customer) { router.push("/checkout"); return; }
    if (method === "card") { const er = validateCard(); setErrors(er); if (Object.keys(er).length) return; }
    setBusy(true);
    setTimeout(() => {
      const order = {
        ref: `PTL-${Date.now().toString().slice(-6)}`,
        method: method === "cod" ? "Cash on Delivery" : "Card Payment (Demo)",
        total, subtotal, delivery, items, customer, date: new Date().toISOString(),
      };
      try { localStorage.setItem("petalicious-last-order", JSON.stringify(order)); sessionStorage.removeItem("petalicious-checkout"); } catch {}
      clearCart();
      router.push("/order-success");
    }, 1200);
  };

  const option = (id, Icon, title, sub) => (
    <label className={cn("flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition", method === id ? "border-rose bg-blush/50" : "border-rose/20 bg-white")}>
      <input type="radio" name="method" checked={method === id} onChange={() => setMethod(id)} className="h-4 w-4 accent-[#A64D65]" />
      <Icon className="h-6 w-6 text-wine" />
      <span><span className="block font-semibold text-wine">{title}</span><span className="text-xs text-charcoal/60">{sub}</span></span>
    </label>
  );
  const fieldErr = (k) => errors[k] && <p role="alert" className="mt-1 text-xs text-red-600">{errors[k]}</p>;

  return (
    <div className="container-p py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <form onSubmit={place} noValidate id="payment-form" className="space-y-5 rounded-2xl border border-rose/10 bg-white p-6 shadow-sm">
          <h1 className="text-2xl text-wine">Payment Method</h1>
          {!customer && <p className="flex gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"><Info className="h-4 w-4 shrink-0" /> Delivery details are missing. You will be sent back to checkout when placing the order.</p>}
          <fieldset className="space-y-3">
            <legend className="sr-only">Choose payment method</legend>
            {option("cod", Banknote, "Cash on Delivery", "Pay when you receive your order")}
            {option("card", CreditCard, "Card Payment (Demo)", "Demo interface only — no real payment is processed")}
          </fieldset>
          {method === "cod" && (
            <p className="flex items-start gap-2 rounded-xl bg-blush/60 p-4 text-sm text-wine"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0" /> You selected Cash on Delivery. Please keep the exact amount ready — our rider will collect it at your doorstep.</p>
          )}
          {method === "card" && (
            <div className="space-y-4 rounded-2xl bg-gradient-to-br from-wine to-rose p-5 text-white">
              <p className="flex items-center gap-2 text-xs"><Info className="h-4 w-4" /> DEMO ONLY — never enter real card details. Nothing is stored or sent anywhere.</p>
              <div>
                <label htmlFor="cname" className="mb-1 block text-xs">Cardholder Name</label>
                <input id="cname" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className="input text-charcoal" placeholder="Name on card" autoComplete="off" />{fieldErr("name")}
              </div>
              <div>
                <label htmlFor="cnum" className="mb-1 block text-xs">Card Number</label>
                <input id="cnum" value={card.number} onChange={onNumber} inputMode="numeric" className="input text-charcoal" placeholder="1234 5678 9012 3456" autoComplete="off" />{fieldErr("number")}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label htmlFor="cexp" className="mb-1 block text-xs">Expiry Date</label><input id="cexp" value={card.expiry} onChange={onExpiry} inputMode="numeric" className="input text-charcoal" placeholder="MM/YY" autoComplete="off" />{fieldErr("expiry")}</div>
                <div><label htmlFor="ccvv" className="mb-1 block text-xs">CVV</label><input id="ccvv" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: digits(e.target.value).slice(0, 4) })} inputMode="numeric" type="password" className="input text-charcoal" placeholder="123" autoComplete="off" />{fieldErr("cvv")}</div>
              </div>
            </div>
          )}
        </form>
        <OrderSummary showItems>
          <Button type="submit" form="payment-form" disabled={busy} className="w-full">
            {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Processing…</> : <><Lock className="h-4 w-4" /> Place Order</>}
          </Button>
          <Button href="/checkout" variant="ghost" className="w-full">Back to Delivery Details</Button>
        </OrderSummary>
      </div>
    </div>
  );
}
