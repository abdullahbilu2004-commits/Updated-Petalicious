import Image from "next/image";
import { Heart, Target, Eye, Scissors, Sparkles, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import Button from "@/components/ui/Button";
import { img } from "@/data/images";

export const metadata = { title: "About Us", description: "The story, mission and handmade craftsmanship behind Petalicious — personalised velvet bags and floral gifts." };

const blocks = [
  [Heart, "Our Story", "Petalicious began at a kitchen table with a roll of velvet and a love of flowers. What started as one bag for a friend’s wedding grew into a brand where every piece is stitched, shaped and finished by hand."],
  [Target, "Our Mission", "To craft meaningful, beautiful accessories that let every woman carry something made just for her — with care in every stitch."],
  [Eye, "Our Vision", "To become Pakistan’s most loved name in personalised handmade accessories and floral gifts."],
];
const values = [[Sparkles, "Personalisation", "Pick your colour, style, florals and details — we build around your outfit."], [Scissors, "Handmade craftsmanship", "Each bag is cut, embroidered and assembled by hand, never mass-produced."], [ShieldCheck, "Quality you can trust", "Premium velvet, tidy finishing and careful packaging on every order."]];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Petalicious" subtitle="Crafted with Love, Designed for You." />
      <section className="container-p grid items-center gap-10 py-14 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-blush shadow-soft">
          <Image src={img.about} alt="Hand holding a handmade pink crystal daisy bag with a pearl handle" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="space-y-6">
          {blocks.map(([I, t, d]) => (
            <div key={t} className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-rose"><I className="h-5 w-5" /></span><div><h2 className="text-2xl text-wine">{t}</h2><p className="mt-1 text-charcoal/75">{d}</p></div></div>
          ))}
        </div>
      </section>
      <section className="bg-blush/60 py-14">
        <div className="container-p">
          <h2 className="section-title text-center">What Makes Us Different</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-charcoal/70">Our unique selling point is customisation: velvet bags designed around your colours, your outfit and your style.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map(([I, t, d]) => <div key={t} className="rounded-2xl bg-white p-6 text-center shadow-sm"><I className="mx-auto h-8 w-8 text-rose" /><h3 className="mt-3 text-xl text-wine">{t}</h3><p className="mt-2 text-sm text-charcoal/70">{d}</p></div>)}
          </div>
          <div className="mt-10 text-center"><Button href="/customize">Customize Your Bag</Button></div>
        </div>
      </section>
    </>
  );
}
