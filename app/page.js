import HeroSection from "@/components/home/HeroSection";
import Newsletter from "@/components/home/Newsletter";
import { Categories, Featured, BestSellers, WhyChoose, CustomizePromo, BrandStory, Testimonials, InstaGallery } from "@/components/home/HomeSections";

export const metadata = {
  title: "Petalicious | Handmade Velvet Bags & Floral Gifts",
  description: "Shop handmade velvet bags, bouquets, resin art and personalised floral gifts. Crafted with Love, Designed for You.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <Categories />
      <Featured />
      <CustomizePromo />
      <WhyChoose />
      <BestSellers />
      <BrandStory />
      <Testimonials />
      <Newsletter />
      <InstaGallery />
    </>
  );
}
