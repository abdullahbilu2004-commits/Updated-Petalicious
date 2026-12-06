export default function PageBanner({ title, subtitle }) {
  return (
    <section className="bg-gradient-to-r from-blush via-ivory to-blush py-12 sm:py-16">
      <div className="container-p">
        <h1 className="text-4xl font-semibold text-wine sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-xl font-serif text-lg italic text-charcoal/70">{subtitle}</p>}
      </div>
    </section>
  );
}
