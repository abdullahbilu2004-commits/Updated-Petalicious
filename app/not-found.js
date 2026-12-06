import Button from "@/components/ui/Button";
export default function NotFound() {
  return (
    <div className="container-p flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1 className="text-4xl text-wine">Page not found</h1>
      <p className="mt-2 text-charcoal/70">The page you are looking for has wilted away.</p>
      <Button href="/shop" className="mt-6">Back to Shop</Button>
    </div>
  );
}
