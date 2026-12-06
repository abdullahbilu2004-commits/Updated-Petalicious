"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, PackageSearch } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductGrid from "@/components/products/ProductGrid";
import FilterSidebar, { priceRanges } from "@/components/products/FilterSidebar";
import SearchBar from "@/components/products/SearchBar";
import Button from "@/components/ui/Button";

const sorts = {
  newest: ["Newest First", () => 0],
  low: ["Price: Low to High", (a, b) => a.price - b.price],
  high: ["Price: High to Low", (a, b) => b.price - a.price],
  rating: ["Top Rated", (a, b) => b.rating - a.rating],
  name: ["Name: A–Z", (a, b) => a.name.localeCompare(b.name)],
};

export default function ShopView() {
  const sp = useSearchParams();
  const { wishlist } = useCart();
  const [query, setQuery] = useState(sp.get("q") || "");
  const [category, setCategory] = useState(sp.get("category") || "all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const onlyWishlist = sp.get("wishlist") === "1";

  const counts = useMemo(() => {
    const c = { all: products.length };
    products.forEach((p) => { c[p.category] = (c[p.category] || 0) + 1; });
    return c;
  }, []);

  const list = useMemo(() => {
    const range = priceRanges.find((r) => r.id === price);
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => (category === "all" || p.category === category) && p.price >= range.min && p.price <= range.max)
      .filter((p) => !q || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q))
      .filter((p) => !onlyWishlist || wishlist.includes(p.slug))
      .sort(sorts[sort][1]);
  }, [query, category, price, sort, onlyWishlist, wishlist]);

  const reset = () => { setQuery(""); setCategory("all"); setPrice("all"); };
  const sidebar = <FilterSidebar category={category} onCategory={setCategory} price={price} onPrice={setPrice} counts={counts} />;

  return (
    <div className="container-p grid gap-8 py-10 lg:grid-cols-[250px_1fr]">
      <div className="hidden lg:block">{sidebar}</div>
      <div>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1"><SearchBar value={query} onChange={setQuery} /></div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowFilters(true)} className="flex h-11 items-center gap-2 rounded-full border border-rose/30 bg-white px-4 text-sm lg:hidden"><SlidersHorizontal className="h-4 w-4" /> Filters</button>
            <label className="flex items-center gap-2 text-sm"><span className="hidden text-charcoal/60 sm:inline">Sort by:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 rounded-full border border-rose/30 bg-white px-4 text-sm outline-none" aria-label="Sort products">
                {Object.entries(sorts).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
          </div>
        </div>
        <p className="mb-4 text-sm text-charcoal/60" aria-live="polite">{onlyWishlist ? "Your wishlist · " : ""}{list.length} product{list.length !== 1 && "s"}</p>
        {list.length ? <ProductGrid products={list} /> : (
          <div className="rounded-2xl bg-white py-16 text-center">
            <PackageSearch className="mx-auto h-10 w-10 text-rose" />
            <p className="mt-3 font-serif text-xl text-wine">No products found</p>
            <Button variant="outline" className="mt-5" onClick={reset}>Clear filters</Button>
          </div>
        )}
      </div>
      {showFilters && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85%] overflow-y-auto bg-ivory p-6">
            <button className="mb-4 ml-auto flex" aria-label="Close filters" onClick={() => setShowFilters(false)}><X className="h-5 w-5" /></button>
            {sidebar}
            <Button className="mt-8 w-full" onClick={() => setShowFilters(false)}>Show {list.length} results</Button>
          </div>
        </div>
      )}
    </div>
  );
}
