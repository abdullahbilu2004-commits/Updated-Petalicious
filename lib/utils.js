export const cn = (...c) => c.filter(Boolean).join(" ");
export const formatPKR = (n) => `PKR ${Number(n).toLocaleString("en-PK")}`;
export const DELIVERY_FEE = 200;
export const FREE_DELIVERY_OVER = 5000;
export const deliveryFor = (subtotal) => (subtotal === 0 || subtotal >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE);

// Human-readable lines describing a customised bag (supports older saved carts too).
export function describeCustom(c) {
  if (!c) return [];
  const lines = [];
  if (c.shape || c.design) lines.push(`${c.shape || ""}${c.shape && c.design ? " · " : ""}${c.design || ""}`);
  else if (c.style) lines.push(`${c.style}${c.flower ? ` · ${c.flower}` : ""}`);
  const b = c.breakdown;
  if (c.colours?.length) lines.push(`Colours: ${c.colours.join(", ")}${b?.colourCharge ? ` (+${formatPKR(b.colourCharge)})` : ""}`);
  if (c.embellishments?.length) {
    const names = typeof c.embellishments[0] === "string" ? c.embellishments : c.embellishments.map((e) => e.name);
    lines.push(`Embellishments: ${names.join(", ")}${b?.embellishmentTotal ? ` (+${formatPKR(b.embellishmentTotal)})` : ""}`);
  }
  if (c.notes) lines.push(`Note: “${c.notes}”`);
  if (c.hasReference) lines.push("Outfit reference attached");
  if (c.estimated) lines.push("Customization charges are estimates until confirmed");
  return lines;
}
