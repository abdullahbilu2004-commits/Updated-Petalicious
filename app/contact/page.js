import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import ContactForm from "@/components/products/ContactForm";

export const metadata = { title: "Contact Us", description: "Get in touch with Petalicious for custom orders, gifting ideas and support." };

export default function ContactPage() {
  const info = [[MapPin, "Johar Town, Lahore, Pakistan"], [Phone, "+92 300 0000000"], [Mail, "hello@petalicious.example"]];
  return (
    <>
      <PageBanner title="Contact Us" subtitle="Questions about a custom order? We would love to hear from you." />
      <div className="container-p grid gap-10 py-12 lg:grid-cols-[1fr_380px]">
        <ContactForm />
        <div className="space-y-6">
          <ul className="space-y-4 rounded-2xl bg-blush/60 p-6">
            {info.map(([I, t]) => <li key={t} className="flex items-center gap-3 text-sm"><I className="h-5 w-5 text-rose" />{t}</li>)}
          </ul>
          <p className="text-xs text-charcoal/50">Contact details are placeholders for this demo.</p>
          <div className="flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full bg-wine p-3 text-white hover:bg-rose"><Instagram className="h-5 w-5" /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full bg-wine p-3 text-white hover:bg-rose"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </>
  );
}
