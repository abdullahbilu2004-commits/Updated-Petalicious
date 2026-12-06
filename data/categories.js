import { photos, stock } from "@/data/images";

export const categories = [
  { slug: "velvet-bags", name: "Velvet Bags", icon: "ShoppingBag", image: photos.butterflyVelvet[0] },
  { slug: "floral-bags", name: "Floral Bags", icon: "Flower2", image: photos.sunflower[0] },
  { slug: "bouquets", name: "Bouquets", icon: "Flower", image: photos.purpleLily[0] },
  { slug: "resin", name: "Resin Collection", icon: "Gem", image: stock.resin[0] },
  { slug: "keychains", name: "Keychains", icon: "KeyRound", image: stock.keychain[0] },
  { slug: "teddy-bears", name: "Teddy Bears & Pandas", icon: "PawPrint", image: stock.teddy[0] },
  { slug: "flower-pots", name: "Flower Pots", icon: "Sprout", image: stock.pot[0] },
  { slug: "jewelry", name: "Jewelry", icon: "Sparkles", image: stock.jewelry[0] },
  { slug: "gajras", name: "Gajras", icon: "Flower", image: stock.gajra[0] },
  { slug: "diaries", name: "Floral Diaries", icon: "BookOpen", image: stock.diary[0] },
];
