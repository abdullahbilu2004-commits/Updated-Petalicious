"use client";
import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ value, onChange, min = 1, max = 10 }) {
  return (
    <div className="inline-flex items-center rounded-full border border-rose/30 bg-white">
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)} className="flex h-10 w-10 items-center justify-center text-wine disabled:opacity-40">
        <Minus className="h-4 w-4" />
      </button>
      <span aria-live="polite" className="w-8 text-center text-sm font-semibold">{value}</span>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)} className="flex h-10 w-10 items-center justify-center text-wine disabled:opacity-40">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
