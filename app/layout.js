import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ToastNotification from "@/components/ui/ToastNotification";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  title: { default: "Petalicious | Handmade Velvet Bags & Floral Gifts", template: "%s | Petalicious" },
  description: "Crafted with Love, Designed for You. Shop customizable handmade velvet bags, bouquets, resin art, jewelry and floral-inspired gifts in Pakistan.",
  openGraph: { title: "Petalicious", description: "Handmade velvet bags and floral-inspired gifts, personalised for you.", siteName: "Petalicious", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ToastNotification />
        </CartProvider>
      </body>
    </html>
  );
}
