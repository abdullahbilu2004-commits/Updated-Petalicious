import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import Logo from "@/components/layout/Logo";
import { categories } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="mt-20 bg-wine text-blush">
      <div className="container-p grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-blush/80">Crafted with Love, Designed for You. Handmade velvet bags and floral-inspired gifts, personalised just for you.</p>
          <div className="mt-5 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"><Instagram className="h-4 w-4" /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[["/", "Home"], ["/shop", "Shop"], ["/customize", "Customize Your Bag"], ["/about", "About Us"], ["/contact", "Contact"], ["/cart", "Cart"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Categories</h3>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/shop?category=${c.slug}`} className="hover:text-white">{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" /> Johar Town, Lahore, Pakistan</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0" /> +92 300 0000000</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0" /> hello@petalicious.example</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-blush/70">© {new Date().getFullYear()} Petalicious. Academic demo project — no real payments are processed.</div>
    </footer>
  );
}
