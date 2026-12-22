import FeaturedCarousel from "./FeaturedCarousel.jsx";
import SectionHeader from "./SectionHeader.jsx";

/**
 * Sección compartida por los carruseles de novedades y destacados de la home.
 * Cada uso monta su propia instancia de carrusel y conserva estado independiente.
 */
export default function HomeProductCarouselSection({
  products,
  onOpenDetail,
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaTo = "/catalogo",
  ariaLabel = title,
}) {
  if (!products.length) return null;

  return (
    <section className="overflow-x-hidden border-b border-brand-border bg-brand-white">
      <div className="mx-auto max-w-6xl min-w-0 px-4 py-12 sm:px-6 sm:py-16">
        <SectionHeader
          eyebrow={eyebrow}
          accent
          title={title}
          subtitle={subtitle}
          ctaLabel={ctaLabel}
          ctaTo={ctaTo}
          ctaTone="accent"
        />
        <div className="rounded-2xl border border-brand-border/80 bg-gradient-to-b from-brand-bg/60 to-brand-white p-2 shadow-[0_10px_40px_rgba(5,5,5,0.05)] sm:p-3">
          <FeaturedCarousel
            products={products}
            onOpenDetail={onOpenDetail}
            ariaLabel={ariaLabel}
            cardAction="add-to-order"
          />
        </div>
      </div>
    </section>
  );
}
