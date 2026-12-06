import Image from "next/image";
import { ArrowRight, Wand2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { img } from "@/data/images";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blush via-ivory to-blush">
      <div className="container-p grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-20">
        <div className="animate-slideUp">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rose">Handmade in Lahore</p>
          <h1 className="text-4xl font-semibold leading-tight text-wine sm:text-5xl lg:text-6xl">Crafted with Love, Designed for You.</h1>
          <p className="mt-5 max-w-md text-lg text-charcoal/75">Handmade velvet bags and floral-inspired gifts, personalised to your colours, your outfit and your style.</p>
          <p className="mt-4 text-sm font-semibold text-rose">Custom handmade bags starting from PKR 2,000</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/shop">Shop Now <ArrowRight className="h-4 w-4" /></Button>
            <Button href="/customize" variant="outline"><Wand2 className="h-4 w-4" /> Customize Your Bag</Button>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] bg-blush shadow-soft">
          <Image src={img.hero} alt="Handmade burgundy velvet butterfly bag with a pearl handle" fill priority sizes="(max-width:1024px) 90vw, 45vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
