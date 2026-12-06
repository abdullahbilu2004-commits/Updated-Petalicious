"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartSummary from "@/components/cart/OrderSummary";
import EmptyCart from "@/components/cart/EmptyCart";
import LoadingState from "@/components/ui/LoadingState";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const empty = { name: "", email: "", phone: "", address: "", city: "", postal: "", notes: "" };

export function validate(v) {
  const e = {};
  if (v.name.trim().length < 3) e.name = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (!/^(\+92|0)?3\d{2}[- ]?\d{7}$/.test(v.phone.replace(/\s/g, ""))) e.phone = "Enter a valid Pakistani mobile number (e.g. 0312 3456789).";
  if (v.address.trim().length < 10) e.address = "Please enter your complete delivery address.";
  if (v.city.trim().length < 2) e.city = "City is required.";
  if (!/^\d{5}$/.test(v.postal)) e.postal = "Postal code must be 5 digits.";
  return e;
}

function Field({ id, label, error, required = true, children }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}{required && <span className="text-rose"> *</span>}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default function CheckoutForm() {
  const router = useRouter();
  const { items, ready } = useCart();
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    try { const s = sessionStorage.getItem("petalicious-checkout"); if (s) setV({ ...empty, ...JSON.parse(s) }); } catch {}
  }, []);

  if (!ready) return <LoadingState />;
  if (!items.length) return <EmptyCart />;

  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const cls = (k) => cn("input", errors[k] && "input-error");
  const props = (k) => ({ id: k, value: v[k], onChange: set(k), className: cls(k), "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  const submit = (e) => {
    e.preventDefault();
    const err = validate(v);
    setErrors(err);
    if (Object.keys(err).length) { document.getElementById(Object.keys(err)[0])?.focus(); return; }
    try { sessionStorage.setItem("petalicious-checkout", JSON.stringify(v)); } catch {}
    router.push("/payment");
  };

  return (
    <div className="container-p py-10">
      <ol className="mb-8 flex items-center justify-center gap-4 text-sm font-medium text-wine">
        {["Cart", "Shipping", "Payment"].map((s, i) => (
          <li key={s} className="flex items-center gap-2"><span className={cn("flex h-7 w-7 items-center justify-center rounded-full text-xs", i <= 1 ? "bg-wine text-white" : "bg-blush")}>{i + 1}</span>{s}</li>
        ))}
      </ol>
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-rose/10 bg-white p-6 shadow-sm" id="checkout-form">
          <h1 className="text-2xl text-wine">Delivery Information</h1>
          <Field id="name" label="Full Name" error={errors.name}><input {...props("name")} autoComplete="name" placeholder="Abdullah Azhar" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="email" label="Email Address" error={errors.email}><input {...props("email")} type="email" autoComplete="email" placeholder="you@example.com" /></Field>
            <Field id="phone" label="Phone Number" error={errors.phone}><input {...props("phone")} type="tel" autoComplete="tel" placeholder="0312 3456789" /></Field>
          </div>
          <Field id="address" label="Complete Delivery Address" error={errors.address}><textarea {...props("address")} rows={2} autoComplete="street-address" placeholder="House #, Street, Area" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="city" label="City" error={errors.city}><input {...props("city")} autoComplete="address-level2" placeholder="Lahore" /></Field>
            <Field id="postal" label="Postal Code" error={errors.postal}><input {...props("postal")} inputMode="numeric" maxLength={5} autoComplete="postal-code" placeholder="54000" /></Field>
          </div>
          <Field id="notes" label="Order Instructions (optional)" required={false}><textarea id="notes" value={v.notes} onChange={set("notes")} rows={3} className="input" placeholder="Any special instructions…" /></Field>
        </form>
        <CartSummary showItems>
          <Button type="submit" form="checkout-form" className="w-full">Proceed to Payment <ArrowRight className="h-4 w-4" /></Button>
          <Button href="/cart" variant="ghost" className="w-full">Back to Cart</Button>
        </CartSummary>
      </div>
    </div>
  );
}
