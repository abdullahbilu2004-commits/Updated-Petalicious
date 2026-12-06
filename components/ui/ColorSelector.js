"use client";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ColorSelector({ colors, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Colour">
      {colors.map((c) => (
        <button key={c.name} type="button" role="radio" aria-checked={value === c.name} aria-label={c.name} title={c.name} onClick={() => onChange(c.name)}
          className={cn("flex h-9 w-9 items-center justify-center rounded-full ring-offset-2 ring-offset-ivory transition hover:scale-110", c.swatch, value === c.name ? "ring-2 ring-wine" : "ring-1 ring-black/10")}>
          {value === c.name && <Check className="h-4 w-4 text-white drop-shadow" />}
        </button>
      ))}
    </div>
  );
}
