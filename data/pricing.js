// ============================================================================
//  PETALICIOUS – CENTRAL PRICING CONFIGURATION
//  Edit prices HERE ONLY. Every page (customizer, cart, checkout) reads this file.
//
//  confirmed: true   -> real, confirmed business price
//  confirmed: false  -> TEMPORARY placeholder. Replace with the real rate, then
//                       set confirmed: true. The website labels unconfirmed
//                       charges as "estimated" until you do.
// ============================================================================

// Basic handmade bag (CONFIRMED by the business)
export const BASE_BAG = { price: 2000, confirmed: true };

// Colours: the first colour is included in the base price.
// Each ADDITIONAL colour adds this charge.            (TEMPORARY – replace)
export const EXTRA_COLOUR_CHARGE = { price: 150, confirmed: false };
export const MAX_COLOURS = 4;

// Bag shapes (all start at the base bag price)
export const shapes = [
  { id: "flower", name: "Flower Bag", description: "Round petal-style bag" },
  { id: "butterfly", name: "Butterfly Bag", description: "Wing-shaped bag" },
];

// Finished designs shown in the customizer. `price` is an extra design charge on top of the base.
// 0 = included in the base price.                      (design charges not provided yet)
export const designs = [
  { id: "sunflower", name: "Sunflower", shape: "flower", price: 0, confirmed: false },
  { id: "crystal-daisy", name: "Crystal Daisy", shape: "flower", price: 0, confirmed: false },
  { id: "pink-daisy", name: "Pink Daisy", shape: "flower", price: 0, confirmed: false },
  { id: "butterfly-velvet", name: "Velvet Butterfly", shape: "butterfly", price: 0, confirmed: false },
  { id: "butterfly-rainbow", name: "Rainbow Butterfly", shape: "butterfly", price: 0, confirmed: false },
];

// Embellishments (decorative extras seen on the handmade bags)   (TEMPORARY prices – replace)
export const embellishments = [
  { id: "pearl-handle", name: "Pearl handle", price: 250, confirmed: false },
  { id: "crystal-border", name: "Crystal border", price: 400, confirmed: false },
  { id: "bead-trim", name: "Pearl bead trim", price: 300, confirmed: false },
  { id: "gem-centre", name: "Gem centre", price: 200, confirmed: false },
];

// Colour palette (swatches). Add/remove colours freely – no price attached to a specific colour.
export const bagColours = [
  { name: "Sunshine Yellow", swatch: "bg-[#F2B418]" },
  { name: "Rose Pink", swatch: "bg-[#E58AA6]" },
  { name: "Blush", swatch: "bg-[#F2C9CF]" },
  { name: "Burgundy", swatch: "bg-[#6B1F3A]" },
  { name: "Lavender", swatch: "bg-[#B79AD6]" },
  { name: "Purple", swatch: "bg-[#6A3A8C]" },
  { name: "Red", swatch: "bg-[#C8344B]" },
  { name: "Cream", swatch: "bg-[#F3E6D0]" },
  { name: "Black", swatch: "bg-[#2B2328]" },
  { name: "Green", swatch: "bg-[#2F6B4F]" },
];

// ---------------------------------------------------------------------------
// Price calculation: Final = Base + Extra colours + Embellishments + Design charge
// ---------------------------------------------------------------------------
export function calculateBagPrice({ colours = [], embellishmentIds = [], designId }) {
  const extraColours = Math.max(0, colours.length - 1);
  const colourCharge = extraColours * EXTRA_COLOUR_CHARGE.price;
  const chosen = embellishments.filter((e) => embellishmentIds.includes(e.id));
  const embellishmentTotal = chosen.reduce((s, e) => s + e.price, 0);
  const design = designs.find((d) => d.id === designId);
  const designCharge = design ? design.price : 0;
  const total = BASE_BAG.price + colourCharge + embellishmentTotal + designCharge;
  const estimated =
    (colourCharge > 0 && !EXTRA_COLOUR_CHARGE.confirmed) ||
    chosen.some((e) => e.price > 0 && !e.confirmed) ||
    (designCharge > 0 && !design.confirmed);
  return {
    base: BASE_BAG.price,
    extraColours,
    colourCharge,
    embellishments: chosen.map((e) => ({ id: e.id, name: e.name, price: e.price })),
    embellishmentTotal,
    designCharge,
    total,
    estimated,
  };
}
