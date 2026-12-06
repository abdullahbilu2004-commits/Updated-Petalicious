import Image from "next/image";
import Link from "next/link";
import { Heart, Gem, Palette, Sparkles, Star, Quote, Instagram, ArrowRight, Wand2 } from "lucide-react";
import Button from "@/components/ui/Button";
import ProductGrid from "@/components/products/ProductGrid";
import CategoryCard from "@/components/home/CategoryCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { img } from "@/data/images";
import { BASE_BAG } from "@/data/pricing";
import { formatPKR } from "@/lib/utils";

export function Heading({ title, href, linkLabel = "View all" }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="section-title">{title}</h2>
      {href && <Link href={href} className="flex items-center gap-1 text-sm font-semibold text-rose hover:underline">{linkLabel} <ArrowRight className="h-4 w-4" /></Link>}
    </div>
  );
}

export const Categories = () => (
  <section className="container-p -mt-4 py-12" aria-labelledby="cats">
    <h2 id="cats" className="sr-only">Shop by category</h2>
    <div className="grid grid-cols-3 gap-6 sm:grid-cols-5 lg:grid-cols-10">{categories.map((c) => <CategoryCard key={c.slug} category={c} />)}</div>
  </section>
);

export const Featured = () => (
  <section className="container-p py-10"><Heading title="Featured Collection" href="/shop" /><ProductGrid products={products.filter((p) => p.featured).slice(0, 4)} /></section>
);

export const BestSellers = () => (
  <section className="container-p py-10"><Heading title="Our Best Sellers" href="/shop" /><ProductGrid products={products.filter((p) => p.bestSeller).slice(0, 4)} /></section>
);

const why = [[Heart, "Handmade with Love", "Every piece is crafted by hand with patience and care."], [Gem, "Premium Quality", "Rich velvet, sturdy lining and durable finishing."], [Palette, "Personalized Designs", "Choose colours, florals and details that suit you."], [Sparkles, "Elegant Finishing", "Neat stitching and gift-ready packaging."]];
export const WhyChoose = () => (
  <section className="bg-blush/60 py-16"><div className="container-p">
    <h2 className="section-title text-center">Why Choose Petalicious</h2>
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {why.map(([I, t, d]) => <div key={t} className="rounded-2xl bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-soft"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blush text-rose"><I className="h-6 w-6" /></span><h3 className="mt-4 text-lg text-wine">{t}</h3><p className="mt-2 text-sm text-charcoal/70">{d}</p></div>)}
    </div>
  </div></section>
);

export const CustomizePromo = () => (
  <section className="container-p py-16"><div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-r from-wine to-rose text-white lg:grid-cols-2">
    <div className="p-8 sm:p-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-blush">Our signature</p>
      <h2 className="mt-2 text-3xl sm:text-4xl">Design a bag that matches your outfit</h2>
      <p className="mt-2 font-semibold text-white">Handmade bags starting from {formatPKR(BASE_BAG.price)}</p>
      <p className="mt-3 text-blush/90">Start with the basic bag, add your favourite colours and embellishments, and watch the price build up as you design — just like choosing toppings.</p>
      <Button href="/customize" className="mt-6 bg-white !text-wine hover:bg-blush"><Wand2 className="h-4 w-4" /> Start Customizing</Button>
    </div>
    <div className="relative aspect-[16/10] lg:h-full"><Image src={img.customizePromo} alt="Hand holding a handmade pink crystal daisy bag with a pearl handle" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /></div>
  </div></section>
);

export const BrandStory = () => (
  <section className="container-p grid items-center gap-10 py-10 lg:grid-cols-2">
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-blush"><Image src={img.workshop} alt="Hand holding a handmade pink daisy bag with a pearl handle" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /></div>
    <div><h2 className="section-title">Our Story</h2><p className="mt-4 leading-relaxed text-charcoal/75">Petalicious began with one velvet bag and a love for flowers. Today, every handmade piece — from bags to bouquets — carries the same promise: made with love, designed for you.</p><Button href="/about" variant="outline" className="mt-6">Read More</Button></div>
  </section>
);

const reviews = [["Sample customer · Ayesha", "The velvet bag matched my wedding outfit perfectly. The embroidery is gorgeous!"], ["Sample customer · Hira", "Beautiful packaging and such soft velvet. Everyone asked where I got it."], ["Sample customer · Sana", "The rose bouquet looks real and will last forever. Perfect gift."]];
export const Testimonials = () => (
  <section className="container-p py-16"><h2 className="section-title text-center">Customer Feedback</h2><p className="mt-1 text-center text-xs text-charcoal/50">Sample testimonials for demonstration</p>
    <div className="mt-8 grid gap-6 md:grid-cols-3">{reviews.map(([n, t]) => (
      <figure key={n} className="rounded-2xl border border-rose/10 bg-white p-6 shadow-sm"><Quote className="h-6 w-6 text-rose/60" /><blockquote className="mt-3 text-sm text-charcoal/80">{t}</blockquote>
        <figcaption className="mt-4 flex items-center justify-between text-sm font-medium text-wine">{n}<span className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}</span></figcaption></figure>
    ))}</div></section>
);

export const InstaGallery = () => (
  <section className="container-p mt-20"><h2 className="section-title text-center">Follow Us on Instagram</h2>
    <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">{img.gallery.map((src, i) => (
      <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Open Instagram" className="group relative aspect-square overflow-hidden rounded-xl bg-blush">
        <Image src={src} alt={`Petalicious handmade product photo ${i + 1}`} fill sizes="(max-width:1024px) 33vw, 16vw" className="object-cover transition duration-500 group-hover:scale-110" loading="lazy" />
        <span className="absolute inset-0 flex items-center justify-center bg-wine/50 opacity-0 transition group-hover:opacity-100"><Instagram className="h-6 w-6 text-white" /></span>
      </a>))}</div></section>
);
