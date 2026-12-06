"use client";
import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (v.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) er.email = "Enter a valid email.";
    if (v.subject.trim().length < 3) er.subject = "Please add a subject.";
    if (v.message.trim().length < 10) er.message = "Message should be at least 10 characters.";
    setErrors(er);
    if (!Object.keys(er).length) { setSent(true); setV({ name: "", email: "", subject: "", message: "" }); }
  };
  const f = (k, label, extra = {}) => (
    <div>
      <label htmlFor={k} className="label">{label}</label>
      {k === "message" ? <textarea id={k} rows={5} value={v[k]} onChange={set(k)} className={cn("input", errors[k] && "input-error")} aria-invalid={!!errors[k]} /> : <input id={k} value={v[k]} onChange={set(k)} className={cn("input", errors[k] && "input-error")} aria-invalid={!!errors[k]} {...extra} />}
      {errors[k] && <p role="alert" className="mt-1 text-xs text-red-600">{errors[k]}</p>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-rose/10 bg-white p-6 shadow-sm">
      {sent && <p role="status" className="flex items-center gap-2 rounded-xl bg-blush p-3 text-sm text-wine"><CheckCircle className="h-4 w-4" /> Thank you! Your message was sent (demo — nothing is stored).</p>}
      {f("name", "Name")}{f("email", "Email", { type: "email" })}{f("subject", "Subject")}{f("message", "Message")}
      <Button type="submit"><Send className="h-4 w-4" /> Send Message</Button>
    </form>
  );
}
