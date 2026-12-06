// Your own product photos are local files in /public/images.
// Categories you have not photographed yet use Unsplash stock photos (STOCK below).
// Replace a stock photo with your own at any time by editing the entry in data/products.js.
const P = "/images/products/";

export const photos = {
  sunflower: [`${P}sunflower-bag-1.jpg`, `${P}sunflower-bag-2.jpg`],
  crystalDaisy: [`${P}crystal-daisy-bag.jpg`],
  pinkDaisy: [`${P}pink-daisy-bag.jpg`],
  butterflyVelvet: [`${P}velvet-butterfly-bag.jpg`],
  butterflyRainbow: [`${P}rainbow-butterfly-bag.jpg`],
  framedBouquet: [`${P}framed-flower-bouquet.jpg`],
  pinkLily: [`${P}pink-lily-bouquet.jpg`],
  redLily: [`${P}red-lily-bouquet.jpg`],
  purpleLily: [`${P}purple-lily-bouquet.jpg`],
};

// Unsplash stock photos for categories without Petalicious photos yet.
// Each photo is a plain Unsplash image ID — to swap one, replace the ID with any ID from unsplash.com.
// If an Unsplash URL ever fails to load, the site shows the branded placeholder instead of a broken image.
const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const stock = {
  resin: [u("1602173574767-37ac01994b2a"), u("1611085583191-a3b181a88401"), u("1573408301185-9146fe634ad0")],
  keychain: [u("1531346878377-a5be20888e57"), u("1622434641406-a158123450f9"), u("1584917865442-de89df76afd3")],
  teddy: [u("1559454403-b8fb88521f11"), u("1558060370-d644479cb6f7"), u("1535572290543-960a8046f5af")],
  pot: [u("1485955900006-10f4d324d411"), u("1463320726281-696a485928c7"), u("1416879595882-3373a0480b5b")],
  jewelry: [u("1515562141207-7a88fb7ce338"), u("1535632066927-ab7c9ab60908"), u("1599643478518-a784e5dc4c8f")],
  gajra: [u("1455659817273-f96807779a8a"), u("1469259943454-aa100abba749"), u("1490750967868-88aa4486c946")],
  diary: [u("1544816155-12df9643f363"), u("1506880018603-83d5b814b5a6"), u("1531346878377-a5be20888e57")],
};
// helper: pick 3 photos starting at an offset so products in one category differ
export const pickStock = (key, offset = 0) => [0, 1, 2].map((i) => stock[key][(offset + i) % stock[key].length]);

export const embellishmentPhotos = {
  "pearl-handle": "/images/embellishments/pearl-handle.jpg",
  "crystal-border": "/images/embellishments/crystal-border.jpg",
  "bead-trim": "/images/embellishments/bead-trim.jpg",
  "gem-centre": "/images/embellishments/gem-centre.jpg",
};

export const img = {
  hero: photos.butterflyVelvet[0],
  customizePromo: photos.crystalDaisy[0],
  about: photos.crystalDaisy[0],
  workshop: photos.pinkDaisy[0],
  gallery: [photos.butterflyVelvet[0], photos.sunflower[0], photos.crystalDaisy[0], photos.purpleLily[0], photos.pinkDaisy[0], photos.redLily[0]],
};
