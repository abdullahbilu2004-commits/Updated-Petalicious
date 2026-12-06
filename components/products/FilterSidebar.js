"use client";
import CategoryIcon from "@/components/ui/CategoryIcon";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

export const priceRanges = [
  { id: "all", label: "Any price", min: 0, max: Infinity },
  { id: "u1000", label: "Under PKR 1,000", min: 0, max: 999 },
  { id: "1000", label: "PKR 1,000 – 1,499", min: 1000, max: 1499 },
  { id: "1500", label: "PKR 1,500 – 1,999", min: 1500, max: 1999 },
  { id: "2000", label: "Above PKR 2,000", min: 2000, max: Infinity },
];

export default function FilterSidebar({ category, onCategory, price, onPrice, counts }) {
  return (
    <aside className="space-y-8" aria-label="Filters">
      <div>
        <h2 className="mb-3 font-serif text-xl text-wine">Categories</h2>
        <ul className="space-y-1">
          {[{ slug: "all", name: "All Products", icon: "LayoutGrid" }, ...categories].map((c) => (
            <li key={c.slug}>
              <button onClick={() => onCategory(c.slug)} aria-pressed={category === c.slug} className={cn("flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition", category === c.slug ? "bg-wine text-white" : "hover:bg-blush")}>
                <span className="flex items-center gap-2"><CategoryIcon name={c.icon} />{c.name}</span>
                <span className="text-xs opacity-70">{counts[c.slug] ?? 0}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <fieldset>
        <legend className="mb-3 font-serif text-xl text-wine">Price Range</legend>
        <div className="space-y-2">
          {priceRanges.map((r) => (
            <label key={r.id} className="flex cursor-pointer items-center gap-2 text-sm">
              <input type="radio" name="price" checked={price === r.id} onChange={() => onPrice(r.id)} className="h-4 w-4 accent-[#A64D65]" /> {r.label}
            </label>
          ))}
        </div>
      </fieldset>
    </aside>
  );
}
