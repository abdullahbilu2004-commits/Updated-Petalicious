"use client";
import { Search } from "lucide-react";
export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-rose/25 bg-white px-4">
      <Search className="h-4 w-4 text-rose" aria-hidden="true" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search products…" aria-label="Search products" className="h-11 w-full bg-transparent text-sm outline-none" />
    </div>
  );
}
