import { notFound } from "next/navigation";
import { products, getProduct, getRelated } from "@/data/products";
import ProductDetail from "@/components/products/ProductDetail";
import ProductGrid from "@/components/products/ProductGrid";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product not found" };
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: `${p.name} | Petalicious`, description: p.description, images: [p.image] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  return (
    <>
      <ProductDetail product={p} />
      <section className="container-p mt-14">
        <h2 className="section-title mb-6">You May Also Like</h2>
        <ProductGrid products={getRelated(p)} />
      </section>
    </>
  );
}
