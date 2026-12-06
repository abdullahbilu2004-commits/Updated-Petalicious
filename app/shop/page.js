import { Suspense } from "react";
import PageBanner from "@/components/ui/PageBanner";
import ShopView from "@/components/products/ShopView";
import LoadingState from "@/components/ui/LoadingState";

export const metadata = {
  title: "Shop Handmade Velvet Bags & Floral Gifts",
  description: "Browse Petalicious handmade velvet bags, bouquets, resin art, keychains, teddy bears, jewelry, gajras and floral diaries.",
  openGraph: { title: "Shop | Petalicious", description: "Find the perfect handmade gift for every occasion." },
};

export default function ShopPage() {
  return (
    <>
      <PageBanner title="Our Collection" subtitle="Find the perfect gift for every occasion" />
      <Suspense fallback={<LoadingState />}><ShopView /></Suspense>
    </>
  );
}
