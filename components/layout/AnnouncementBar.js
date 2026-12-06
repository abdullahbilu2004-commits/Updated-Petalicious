import { Truck } from "lucide-react";
export default function AnnouncementBar() {
  return (
    <div className="bg-wine px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
      <Truck className="mr-2 inline h-4 w-4" aria-hidden="true" />
      Free delivery on orders over PKR 5,000 · Cash on Delivery available across Pakistan
    </div>
  );
}
