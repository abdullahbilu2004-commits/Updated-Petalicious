import { photos, pickStock } from "@/data/images";
import { BASE_BAG } from "@/data/pricing";

export const velvetColors = [
  { name: "Burgundy", swatch: "bg-[#6B1F3A]" },
  { name: "Rose Pink", swatch: "bg-[#E8A5B5]" },
  { name: "Cream", swatch: "bg-[#F3E6D0]" },
  { name: "Black", swatch: "bg-[#2B2328]" },
  { name: "Emerald", swatch: "bg-[#1F5A44]" },
  { name: "Navy", swatch: "bg-[#2B4C8C]" },
];
const pick = (...names) => velvetColors.filter((c) => names.includes(c.name));
const generic = [
  { name: "Blush", swatch: "bg-[#F2C9CF]" },
  { name: "Ivory", swatch: "bg-[#F3E6D0]" },
  { name: "Wine", swatch: "bg-[#6B3548]" },
];

const base = {
  velvet: { material: "Handmade textile with hand-finished detailing and a pearl-bead handle", care: "Spot clean with a soft dry cloth. Store in the dust bag away from moisture.", time: "5–7 working days" },
  floral: { material: "Handmade textile flower design with a pearl-bead handle", care: "Wipe gently with a dry cloth. Avoid water and direct sunlight.", time: "4–6 working days" },
  bouquet: { material: "Handmade chenille-style flowers with paper wrapping and satin ribbon", care: "Keep dry, dust lightly with a soft brush. Lasts for years.", time: "3–5 working days" },
  resin: { material: "Food-safe epoxy resin with dried flowers and gold foil", care: "Wipe with a damp cloth. Keep away from heat above 45°C.", time: "5–8 working days" },
  keychain: { material: "Resin, beads, and pearl charms on a gold-tone ring", care: "Avoid water and perfume contact. Wipe with a dry cloth.", time: "2–4 working days" },
  teddy: { material: "Ultra-soft plush with satin ribbon, polyester fill", care: "Surface wash only. Air dry away from direct heat.", time: "3–5 working days" },
  pot: { material: "Ceramic pot with hand-made everlasting flowers", care: "Dust with a soft brush. No watering needed.", time: "3–5 working days" },
  jewelry: { material: "Hypoallergenic alloy, resin petals, freshwater-style pearls", care: "Store dry in the pouch. Avoid perfume and water.", time: "3–5 working days" },
  gajra: { material: "Fabric and bead flowers on a stitched cotton base", care: "Store flat in the box. Keep dry.", time: "2–4 working days" },
  diary: { material: "A5 hardcover with velvet and floral embroidery, 160 gsm pages", care: "Keep in a cool, dry place. Avoid liquids.", time: "4–6 working days" },
};

// slug, name, category, price, oldPrice, rating, reviews, photos[], colors, description, tags, designId
// Photographed products use the business's own photos (see data/images.js).
// Categories without Petalicious photos use Unsplash stock photos (pickStock). Swap in your own photos when ready.
// Prices: bags = confirmed base price (data/pricing.js). Non-bag prices are SAMPLE values – replace with real ones.
const asShown = (swatch) => [{ name: "As shown", swatch }];
const rows = [
  // ---- Handmade bags (main collection) ----
  ["sunflower-pearl-bag", "Sunflower Pearl Bag", "floral-bags", BASE_BAG.price, null, 4.9, 124, photos.sunflower, asShown("bg-[#F2B418]"), "A handmade sunflower bag with soft textured petals and a pearl-bead handle. Starting price — customise the colours and embellishments to make it yours.", ["featured"], "sunflower"],
  ["velvet-butterfly-bag", "Velvet Butterfly Bag", "velvet-bags", BASE_BAG.price, null, 4.9, 97, photos.butterflyVelvet, asShown("bg-[#6B1F3A]"), "A burgundy velvet butterfly bag with embroidered wing detail, bead accents and a pearl handle. Starting price — customise to your style.", ["featured"], "butterfly-velvet"],
  ["rainbow-butterfly-bag", "Rainbow Butterfly Bag", "velvet-bags", BASE_BAG.price, null, 4.8, 86, photos.butterflyRainbow, asShown("bg-[#A64D9C]"), "A colourful handmade butterfly bag with layered wings, gem accents and a pearl handle. Starting price — choose your own colours.", ["featured"], "butterfly-rainbow"],
  ["crystal-daisy-velvet-bag", "Crystal Daisy Velvet Bag", "velvet-bags", BASE_BAG.price, null, 4.9, 118, photos.crystalDaisy, asShown("bg-[#E8A5C0]"), "A pink velvet daisy bag with a sparkling crystal centre and beaded petal edges, finished with a pearl handle. Starting price.", ["best"], "crystal-daisy"],
  ["pink-daisy-bag", "Pink Daisy Bag", "floral-bags", BASE_BAG.price, null, 4.8, 73, photos.pinkDaisy, asShown("bg-[#D4577F]"), "A handmade daisy bag in layered pink petals with a soft yellow centre and a pearl handle. Starting price.", ["featured"], "pink-daisy"],
  // ---- Bouquets & frames ----
  ["purple-lily-bouquet", "Purple Lily Bouquet", "bouquets", 1599, null, 4.9, 210, photos.purpleLily, [{ name: "Purple", swatch: "bg-[#B15FA6]" }], "A handmade bouquet of plum-purple lilies wrapped in lavender paper with a cream satin bow.", ["best"]],
  ["pink-lily-bouquet", "Pink Lily Bouquet", "bouquets", 1899, null, 4.8, 58, photos.pinkLily, [{ name: "Pink", swatch: "bg-[#F2A5C2]" }], "Soft pink lilies with a sparkling touch, wrapped in blush paper with a satin ribbon and a handwritten message card.", ["best"]],
  ["red-lily-engagement-bouquet", "Red Lily Bouquet", "bouquets", 2199, null, 4.7, 34, photos.redLily, [{ name: "Red", swatch: "bg-[#D9455F]" }], "Bold coral-red lilies in blush wrapping with a cream bow and a message card — ideal for engagements and celebrations.", ["best"]],
  ["framed-flower-bouquet", "Framed Flower Bouquet", "bouquets", 1299, null, 4.9, 66, photos.framedBouquet, [{ name: "Multicolour", swatch: "bg-[#8EC9E8]" }], "A handmade pastel flower bouquet mounted in a black frame with a handwritten note — a gift that lasts.", []],
  // ---- Other handmade categories (photos to be supplied) ----
  ["resin-flower-coaster", "Resin Flower Coaster Set", "resin", 999, 1299, 4.7, 61, pickStock("resin", 0), generic, "Set of 2 resin coasters with pressed flowers and gold foil.", ["featured"]],
  ["resin-floral-tray", "Resin Floral Trinket Tray", "resin", 1299, null, 4.8, 45, pickStock("resin", 1), generic, "A glossy trinket tray with real pressed petals sealed in resin.", []],
  ["resin-name-keychain", "Resin Floral Keychain", "keychains", 499, 699, 4.8, 142, pickStock("keychain", 0), generic, "Personalised resin keychain with a pearl charm and pressed flowers.", []],
  ["pearl-rose-keychain", "Pearl Rose Keychain", "keychains", 799, null, 4.7, 78, pickStock("keychain", 1), generic, "Rose keychain with pearl beads and gold hardware.", []],
  ["ribbon-teddy-bear", "Ribbon Teddy Bear", "teddy-bears", 1999, 2499, 4.9, 187, pickStock("teddy", 0), [{ name: "Brown", swatch: "bg-[#B98B66]" }, { name: "Cream", swatch: "bg-[#F3E6D0]" }, { name: "Pink", swatch: "bg-[#F2C9CF]" }], "A cuddly teddy bear with a satin burgundy bow — the perfect gift.", []],
  ["cuddle-panda", "Cuddle Panda", "teddy-bears", 1799, null, 4.8, 92, pickStock("teddy", 1), [{ name: "Classic", swatch: "bg-[#2B2328]" }], "A super-soft panda plush with a floral ribbon.", []],
  ["blush-rose-flower-pot", "Blush Rose Flower Pot", "flower-pots", 1299, null, 4.8, 64, pickStock("pot", 0), generic, "Everlasting handmade roses in a ceramic pot — for desks and shelves.", []],
  ["tulip-garden-pot", "Tulip Garden Pot", "flower-pots", 1099, 1399, 4.6, 37, pickStock("pot", 1), generic, "A bright tulip arrangement that adds spring to any corner.", []],
  ["elegant-pearl-earrings", "Elegant Pearl Earrings", "jewelry", 1299, 1599, 4.8, 103, pickStock("jewelry", 0), generic, "Handmade floral earrings with pearl drops and resin petals.", []],
  ["petal-necklace", "Petal Drop Necklace", "jewelry", 1599, null, 4.7, 55, pickStock("jewelry", 1), generic, "A delicate necklace with a resin petal pendant.", []],
  ["jasmine-gajra", "Jasmine Gajra", "gajras", 599, null, 4.9, 156, pickStock("gajra", 0), generic, "Handmade jasmine-style gajra that you can reuse again and again.", []],
  ["rose-bridal-gajra", "Rose Bridal Gajra", "gajras", 899, 1099, 4.8, 71, pickStock("gajra", 1), generic, "Pair of rose gajras with pearl accents for bridal looks.", []],
  ["floral-diary", "Floral Diary", "diaries", 799, 999, 4.8, 119, pickStock("diary", 0), [{ name: "Burgundy", swatch: "bg-[#6B1F3A]" }, { name: "Pink", swatch: "bg-[#E8A5B5]" }], "A5 hardcover diary with a floral cover.", []],
  ["blossom-journal", "Blossom Journal", "diaries", 699, null, 4.6, 44, pickStock("diary", 1), generic, "Lay-flat journal with a pressed-flower style cover.", []],
];

const catKey = { "velvet-bags": "velvet", "floral-bags": "floral", bouquets: "bouquet", resin: "resin", keychains: "keychain", "teddy-bears": "teddy", "flower-pots": "pot", jewelry: "jewelry", gajras: "gajra", diaries: "diary" };

export const products = rows.map(([slug, name, category, price, oldPrice, rating, reviews, images, colors, description, tags, designId]) => ({
  slug, name, category, price, oldPrice, rating, reviews, colors, description,
  images,
  image: images[0] || null,
  bestSeller: tags.includes("best"),
  featured: tags.includes("featured"),
  customizable: Boolean(designId),
  designId: designId || null,
  ...base[catKey[category]],
  specs: [["Category", category.replace("-", " ")], ["Handmade", "Yes, in Lahore"], ["Production time", base[catKey[category]].time]],
}));

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const getRelated = (p, n = 4) => products.filter((x) => x.category === p.category && x.slug !== p.slug).concat(products.filter((x) => x.category !== p.category)).slice(0, n);
