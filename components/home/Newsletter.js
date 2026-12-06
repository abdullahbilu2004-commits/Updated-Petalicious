"use client";
import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const submit = (e) => { e.preventDefault(); setState(/^\S+@\S+\.\S+$/.test(email) ? "ok" : "error"); if (/^\S+@\S+\.\S+$/.test(email)) setEmail(""); };
  return (
    <section className="container-p mt-20">
      <div className="rounded-3xl bg-wine px-6 py-12 text-center text-white sm:px-12">
        <Mail className="mx-auto h-8 w-8 text-blush" />
        <h2 className="mt-3 text-3xl">Join the Petalicious Garden</h2>
        <p className="mx-auto mt-2 max-w-md text-blush/80">Get early access to new collections and offers. (Demo form — no emails are stored.)</p>
        <form onSubmit={submit} noValidate className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
          <label htmlFor="nl" className="sr-only">Email address</label>
          <input id="nl" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input flex-1 rounded-full text-charcoal" />
          <Button type="submit" className="bg-blush !text-wine hover:bg-white">Subscribe</Button>
        </form>
        {state === "ok" && <p role="status" className="mt-3 flex items-center justify-center gap-2 text-sm"><CheckCircle className="h-4 w-4" /> Thank you for subscribing!</p>}
        {state === "error" && <p role="alert" className="mt-3 text-sm text-blush">Please enter a valid email address.</p>}
      </div>
    </section>
  );
}
