import { ShoppingBag, Flower2, Flower, Gem, KeyRound, PawPrint, Sprout, Sparkles, BookOpen, LayoutGrid } from "lucide-react";
const map = { ShoppingBag, Flower2, Flower, Gem, KeyRound, PawPrint, Sprout, Sparkles, BookOpen, LayoutGrid };
export default function CategoryIcon({ name, className = "h-4 w-4" }) {
  const I = map[name] || LayoutGrid;
  return <I className={className} strokeWidth={1.75} />;
}
