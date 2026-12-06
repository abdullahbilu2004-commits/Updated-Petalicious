"use client";
import { CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ToastNotification() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div role="status" key={toast.id} className="fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 animate-slideUp items-center gap-2 rounded-full bg-wine px-5 py-3 text-sm font-medium text-white shadow-soft">
      <CheckCircle className="h-4 w-4" /> {toast.message}
    </div>
  );
}
