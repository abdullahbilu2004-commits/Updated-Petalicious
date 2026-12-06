import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
export default function CategoryCard({ category: c }) {
  return (
    <Link href={`/shop?category=${c.slug}`} className="group flex flex-col items-center gap-2 text-center">
      <span className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-white bg-blush shadow-soft transition group-hover:scale-105 sm:h-24 sm:w-24">
        <SafeImage src={c.image} alt={c.name} fill sizes="96px" className="object-cover" />
      </span>
      <span className="text-xs font-medium text-wine group-hover:text-rose sm:text-sm">{c.name}</span>
    </Link>
  );
}
