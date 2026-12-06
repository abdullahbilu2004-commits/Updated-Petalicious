"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { deliveryFor } from "@/lib/utils";
import { getProduct } from "@/data/products";

const CartContext = createContext(null);
const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Re-sync saved items with the current catalogue (photos/prices changed, some old sample items were retired).
    const saved = read("petalicious-cart", []);
    setItems(
      saved
        .filter((i) => (i.custom ? i.custom.version === 2 : getProduct(i.slug)))
        .map((i) => {
          if (i.custom) return i;
          const p = getProduct(i.slug);
          return { ...i, name: p.name, price: p.price, image: p.image };
        })
    );
    setWishlist(read("petalicious-wishlist", []));
    setReady(true);
  }, []);
  useEffect(() => { if (ready) write("petalicious-cart", items); }, [items, ready]);
  useEffect(() => { if (ready) write("petalicious-wishlist", wishlist); }, [wishlist, ready]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = useCallback((message) => setToast({ message, id: Date.now() }), []);

  const addItem = useCallback((item, qty = 1) => {
    const key = `${item.slug}|${item.color || ""}|${item.custom ? JSON.stringify(item.custom) : ""}`;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { ...item, key, qty }];
    });
    notify(`${item.name} added to cart`);
  }, [notify]);

  const updateQty = useCallback((key, qty) => setItems((p) => p.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(10, qty)) } : i))), []);
  const removeItem = useCallback((key) => setItems((p) => p.filter((i) => i.key !== key)), []);
  const clearCart = useCallback(() => setItems([]), []);
  const toggleWishlist = useCallback((slug) => {
    setWishlist((p) => {
      const has = p.includes(slug);
      notify(has ? "Removed from wishlist" : "Saved to wishlist");
      return has ? p.filter((s) => s !== slug) : [...p, slug];
    });
  }, [notify]);

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
    const delivery = deliveryFor(subtotal);
    return { items, count, subtotal, delivery, total: subtotal + delivery, wishlist, toast, ready, addItem, updateQty, removeItem, clearCart, toggleWishlist, notify };
  }, [items, wishlist, toast, ready, addItem, updateQty, removeItem, clearCart, toggleWishlist, notify]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
