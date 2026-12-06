import { ShoppingBag } from "lucide-react";
import Button from "@/components/ui/Button";
export default function EmptyCart() {
  return (
    <div className="container-p flex min-h-[50vh] flex-col items-center justify-center text-center">
      <ShoppingBag className="h-14 w-14 text-rose" strokeWidth={1.25} />
      <h1 className="mt-4 text-3xl text-wine">Your cart is empty</h1>
      <p className="mt-2 text-charcoal/70">Discover handmade velvet bags and floral gifts you will love.</p>
      <Button href="/shop" className="mt-6">Start Shopping</Button>
    </div>
  );
}
