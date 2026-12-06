"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Save, ShoppingCart, UploadCloud, X, Check, Info } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { photos, embellishmentPhotos } from "@/data/images";
import { shapes, designs, embellishments, bagColours, BASE_BAG, EXTRA_COLOUR_CHARGE, MAX_COLOURS, calculateBagPrice } from "@/data/pricing";
import { formatPKR, cn } from "@/lib/utils";

const designImage = { sunflower: photos.sunflower[0], "crystal-daisy": photos.crystalDaisy[0], "pink-daisy": photos.pinkDaisy[0], "butterfly-velvet": photos.butterflyVelvet[0], "butterfly-rainbow": photos.butterflyRainbow[0] };
const shapeImage = { flower: photos.sunflower[0], butterfly: photos.butterflyVelvet[0] };
const STORAGE_KEY = "petalicious-customization-v2";
const mark = (confirmed) => (confirmed ? "" : "*");

function Step({ n, title, hint, children }) {
  return (
    <section>
      <h2 className="mb-1 flex items-center gap-2 font-serif text-lg text-wine"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-wine text-xs text-white">{n}</span>{title}</h2>
      {hint && <p className="mb-3 ml-9 text-xs text-charcoal/60">{hint}</p>}
      <div className={hint ? "" : "mt-3"}>{children}</div>
    </section>
  );
}

export default function CustomizationForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const { addItem, notify } = useCart();
  const fileRef = useRef(null);
  const startDesign = designs.find((d) => d.id === sp.get("design")) || designs[0];
  const [designId, setDesignId] = useState(startDesign.id);
  const [shapeId, setShapeId] = useState(startDesign.shape);
  const [colours, setColours] = useState([]);
  const [extras, setExtras] = useState([]);
  const [notes, setNotes] = useState("");
  const [ref, setRef] = useState(null);
  const [saved, setSaved] = useState(false);

  // Restore a saved design (only when the visitor did not arrive from a specific product).
  useEffect(() => {
    if (sp.get("design")) return;
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!s) return;
      const d = designs.find((x) => x.id === s.designId);
      if (d) { setDesignId(d.id); setShapeId(d.shape); }
      setColours((s.colours || []).filter((c) => bagColours.some((b) => b.name === c)));
      setExtras((s.extras || []).filter((id) => embellishments.some((e) => e.id === id)));
      setNotes(s.notes || "");
    } catch {}
  }, [sp]);
  useEffect(() => () => { if (ref) URL.revokeObjectURL(ref.url); }, [ref]);

  const design = designs.find((d) => d.id === designId);
  const shape = shapes.find((s) => s.id === shapeId);
  const shapeDesigns = designs.filter((d) => d.shape === shapeId);
  const breakdown = useMemo(() => calculateBagPrice({ colours, embellishmentIds: extras, designId }), [colours, extras, designId]);

  const pickShape = (id) => { setShapeId(id); if (design.shape !== id) setDesignId(designs.find((d) => d.shape === id).id); };
  const toggleColour = (name) => setColours((p) => {
    if (p.includes(name)) return p.filter((c) => c !== name);
    if (p.length >= MAX_COLOURS) { notify(`You can choose up to ${MAX_COLOURS} colours`); return p; }
    return [...p, name];
  });
  const toggleExtra = (id) => setExtras((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) return notify("Please upload an image file");
    if (f.size > 5 * 1024 * 1024) return notify("Image must be under 5 MB");
    setRef({ url: URL.createObjectURL(f), name: f.name });
  };
  const save = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ designId, colours, extras, notes })); } catch {}
    setSaved(true); notify("Customization saved");
  };
  const add = () => {
    const custom = {
      version: 2, shape: shape.name, design: design.name, colours, embellishments: breakdown.embellishments.map((e) => e.name),
      notes: notes.trim(), hasReference: !!ref, estimated: breakdown.estimated,
      breakdown: { base: breakdown.base, colourCharge: breakdown.colourCharge, embellishmentTotal: breakdown.embellishmentTotal, designCharge: breakdown.designCharge, total: breakdown.total },
    };
    addItem({ slug: "custom-bag", name: "Custom Handmade Bag", price: breakdown.total, image: designImage[designId], custom }, 1);
    router.push("/cart");
  };

  return (
    <div className="container-p py-10 pb-28 lg:pb-10">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-blush shadow-soft">
            <SafeImage key={designId} src={designImage[designId]} alt={`${design.name} handmade bag`} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-3 text-xs backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-wine">{shape.name} · {design.name}</span>
                <span className="font-serif text-lg font-semibold text-wine">{formatPKR(breakdown.total)}</span>
              </div>
              {colours.length > 0 && (
                <div className="mt-2 flex items-center gap-1.5" aria-label="Chosen colours">
                  {colours.map((c) => <span key={c} title={c} className={cn("h-4 w-4 rounded-full ring-1 ring-black/10", bagColours.find((b) => b.name === c)?.swatch)} />)}
                </div>
              )}
              <p className="mt-2 text-charcoal/60">The photo shows our finished reference design. Your bag is handmade in your chosen colours and details.</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl text-wine">Design Your Own Bag</h1>
            <p className="mt-2 text-charcoal/70">Start from the basic handmade bag at <b>{formatPKR(BASE_BAG.price)}</b>, then add colours and embellishments. Your price updates as you go.</p>
          </div>

          <Step n={1} title="Choose Your Basic Bag" hint={`Every bag starts at ${formatPKR(BASE_BAG.price)}.`}>
            <div className="grid grid-cols-2 gap-3">
              {shapes.map((s) => (
                <button key={s.id} onClick={() => pickShape(s.id)} aria-pressed={shapeId === s.id} className={cn("relative overflow-hidden rounded-2xl border-2 bg-white text-left transition", shapeId === s.id ? "border-rose shadow-soft" : "border-transparent")}>
                  <div className="relative aspect-[4/3]"><SafeImage src={shapeImage[s.id]} alt={s.name} fill sizes="(max-width:640px) 45vw, 220px" className="object-cover" /></div>
                  <span className="block p-3 text-sm font-medium">{s.name}<span className="block text-xs text-charcoal/60">{s.description} · {formatPKR(BASE_BAG.price)}</span></span>
                  {shapeId === s.id && <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-wine text-white"><Check className="h-4 w-4" /></span>}
                </button>
              ))}
            </div>
          </Step>

          <Step n={2} title="Pick Your Colours" hint={`First colour is included. Each extra colour adds ${formatPKR(EXTRA_COLOUR_CHARGE.price)}${mark(EXTRA_COLOUR_CHARGE.confirmed)} (up to ${MAX_COLOURS} colours).`}>
            <div className="flex flex-wrap gap-3" role="group" aria-label="Bag colours">
              {bagColours.map((c) => {
                const on = colours.includes(c.name);
                return (
                  <button key={c.name} type="button" onClick={() => toggleColour(c.name)} aria-pressed={on} aria-label={c.name} title={c.name}
                    className={cn("flex h-10 w-10 items-center justify-center rounded-full ring-offset-2 ring-offset-ivory transition hover:scale-110", c.swatch, on ? "ring-2 ring-wine" : "ring-1 ring-black/10")}>
                    {on && <Check className="h-4 w-4 text-white drop-shadow" />}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-charcoal/70" aria-live="polite">
              {colours.length ? <>Selected: {colours.join(", ")} — {breakdown.colourCharge ? `+${formatPKR(breakdown.colourCharge)}${mark(EXTRA_COLOUR_CHARGE.confirmed)}` : "included"}</> : "No colour selected yet (we will confirm with you)."}
            </p>
          </Step>

          <Step n={3} title="Add Embellishments" hint="Tap to add — select as many as you like.">
            <div className="grid gap-3 sm:grid-cols-2">
              {embellishments.map((e) => {
                const on = extras.includes(e.id);
                return (
                  <button key={e.id} type="button" onClick={() => toggleExtra(e.id)} aria-pressed={on} className={cn("flex items-center gap-3 rounded-xl border-2 bg-white p-2 text-left transition", on ? "border-rose bg-blush/50" : "border-transparent")}>
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-blush"><SafeImage src={embellishmentPhotos[e.id]} alt={e.name} fill sizes="64px" className="object-cover" /></span>
                    <span className="flex-1 text-sm font-medium">{e.name}<span className="block text-xs text-rose">+{formatPKR(e.price)}{mark(e.confirmed)}</span></span>
                    <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border", on ? "border-wine bg-wine text-white" : "border-rose/30")}>{on && <Check className="h-4 w-4" />}</span>
                  </button>
                );
              })}
            </div>
          </Step>

          <Step n={4} title="Select a Design" hint="Choose one of our handmade designs for your bag shape.">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {shapeDesigns.map((d) => (
                <button key={d.id} onClick={() => setDesignId(d.id)} aria-pressed={designId === d.id} className={cn("overflow-hidden rounded-xl border-2 bg-white text-center text-xs transition", designId === d.id ? "border-rose shadow-soft" : "border-transparent")}>
                  <div className="relative aspect-square"><SafeImage src={designImage[d.id]} alt={`${d.name} design`} fill sizes="160px" className="object-cover" /></div>
                  <span className="block p-2 font-medium">{d.name}<span className="block text-charcoal/60">{d.price ? `+${formatPKR(d.price)}${mark(d.confirmed)}` : "Included"}</span></span>
                </button>
              ))}
            </div>
          </Step>

          <Step n={5} title="Outfit Reference & Notes" hint="Optional — help us match your outfit.">
            <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="sr-only" id="outfit" />
            {ref ? (
              <div className="flex items-center gap-3 rounded-xl border border-rose/20 bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ref.url} alt="Outfit reference preview" className="h-16 w-16 rounded-lg object-cover" />
                <span className="flex-1 truncate text-sm">{ref.name}</span>
                <button onClick={() => { setRef(null); if (fileRef.current) fileRef.current.value = ""; }} aria-label="Remove reference image" className="rounded-full p-2 hover:bg-blush"><X className="h-4 w-4" /></button>
              </div>
            ) : (
              <label htmlFor="outfit" className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-rose/30 bg-white p-6 text-center text-sm text-charcoal/70 hover:bg-blush/40"><UploadCloud className="h-7 w-7 text-rose" />Upload your outfit photo<span className="text-xs">Preview stays on your device · max 5 MB</span></label>
            )}
            <label htmlFor="notes" className="label mt-4">Special instructions</label>
            <textarea id="notes" rows={3} maxLength={300} value={notes} onChange={(e) => setNotes(e.target.value)} className="input" placeholder="Occasion, outfit colours, preferred details…" />
          </Step>

          <section className="rounded-2xl border border-rose/15 bg-white p-5" aria-label="Customization summary" aria-live="polite">
            <h2 className="mb-3 font-serif text-lg text-wine">Your Summary</h2>
            <dl className="space-y-1.5 text-sm">
              <Row l={`Basic bag · ${shape.name}`} v={formatPKR(breakdown.base)} />
              <Row l={`Design · ${design.name}`} v={breakdown.designCharge ? `+${formatPKR(breakdown.designCharge)}` : "Included"} />
              <Row l={`Colours${colours.length ? ` · ${colours.join(", ")}` : ""}`} v={breakdown.colourCharge ? `+${formatPKR(breakdown.colourCharge)}${mark(EXTRA_COLOUR_CHARGE.confirmed)}` : "Included"} />
              {breakdown.embellishments.length === 0 && <Row l="Embellishments · none" v="—" />}
              {breakdown.embellishments.map((e) => <Row key={e.id} l={`Embellishment · ${e.name}`} v={`+${formatPKR(e.price)}${mark(embellishments.find((x) => x.id === e.id).confirmed)}`} />)}
            </dl>
            <p className="mt-3 flex justify-between border-t border-rose/10 pt-3 text-lg font-semibold text-wine"><span>Final price</span><span>{formatPKR(breakdown.total)}</span></p>
            {breakdown.estimated && <p className="mt-2 flex gap-1.5 text-xs text-charcoal/60"><Info className="h-3.5 w-3.5 shrink-0" /> * Estimated charge — final customization rates will be confirmed by Petalicious.</p>}
            <p className="mt-1 text-xs text-charcoal/50">Made to order · production time 5–8 working days.</p>
          </section>

          <div className="flex flex-wrap gap-3">
            <Button variant="ghost" onClick={() => router.back()}><ArrowLeft className="h-4 w-4" /> Back</Button>
            <Button variant="outline" onClick={save}>{saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />} Save Customization</Button>
            <Button onClick={add}><ShoppingCart className="h-4 w-4" /> Add to Cart · {formatPKR(breakdown.total)}</Button>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-rose/15 bg-ivory/95 px-4 py-3 backdrop-blur lg:hidden">
        <div><p className="text-xs text-charcoal/60">Your bag</p><p className="font-serif text-xl font-semibold text-wine">{formatPKR(breakdown.total)}</p></div>
        <Button onClick={add}><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
      </div>
    </div>
  );
}

function Row({ l, v }) {
  return <div className="flex justify-between gap-3"><dt className="text-charcoal/80">{l}</dt><dd className="shrink-0 font-medium">{v}</dd></div>;
}
