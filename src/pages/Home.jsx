import { ShoppingBag, BadgeCheck, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import BrandStrip from "../components/BrandStrip.jsx";
import HeroCarousel from "../components/HeroCarousel.jsx";
import HomeProductCarouselSection from "../components/HomeProductCarouselSection.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import ProductModal from "../components/ProductModal.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import { useCampaignState } from "../context/campaignState.js";
import { useOrder } from "../context/orderState.js";
import { getActiveProducts } from "../data/products.js";
import { resolveSharedCampaign } from "../utils/campaignPricing.js";
import { generalWhatsAppUrl } from "../utils/whatsapp.js";
import { catalogCtaPrimary } from "../utils/catalogCta.js";
import { publicAssetUrl } from "../utils/publicAsset.js";

const orderSteps = [
  {
    step: "01",
    title: "Elige tus productos",
    body: "Selecciona formatos, tallas y cantidades y añádelos a tu pedido.",
    Icon: ShoppingBag,
  },
  {
    step: "02",
    title: "Revisa y solicita",
    body: "Abre Mi pedido, ajusta tu selección y continúa por WhatsApp con el resumen preparado.",
    Icon: MessageCircle,
  },
  {
    step: "03",
    title: "Te lo confirmamos",
    body: "Te confirmamos disponibilidad, importe final, envío o recogida y forma de pago.",
    Icon: BadgeCheck,
  },
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { activeCampaigns } = useCampaignState();
  const { openPanel } = useOrder();
  const active = getActiveProducts();
  const newProducts = active.filter((p) => p.isNew === true);
  const featured = active.filter((p) => p.featured);
  const featuredCampaign = resolveSharedCampaign(featured, activeCampaigns);
  const merchandisingPreview = active
    .filter((p) => p.brand === "sanitattoo")
    .sort((a, b) => Number(b.merchandisingFeatured) - Number(a.merchandisingFeatured))
    .slice(0, 3);

  return (
    <>
      <HeroCarousel />

      <HomeProductCarouselSection
        key={`new-${newProducts.map((p) => p.id).join("|")}`}
        products={newProducts}
        onOpenDetail={setSelectedProduct}
        eyebrow="Recién llegados"
        title="Productos nuevos"
        subtitle="Descubre las últimas incorporaciones al catálogo profesional de SanitattooSupply."
        ctaLabel="Ver catálogo completo"
        ariaLabel="Productos nuevos"
      />

      <HomeProductCarouselSection
        key={`featured-${featured.map((p) => p.id).join("|")}`}
        products={featured}
        onOpenDetail={setSelectedProduct}
        eyebrow={featuredCampaign?.copy.featuredEyebrow ?? "Favoritos del estudio"}
        title={featuredCampaign?.copy.featuredTitle ?? "Productos destacados"}
        subtitle={
          featuredCampaign?.copy.featuredSubtitle ??
          "Selección de productos diseñados para acompañar cada sesión con precisión, comodidad y confianza."
        }
        ctaLabel={featuredCampaign?.copy.featuredCtaLabel ?? "Ver catálogo completo"}
        ctaTo={featuredCampaign?.copy.featuredCtaTo ?? "/catalogo"}
        ariaLabel="Productos destacados"
      />

      <BrandStrip />

      <section
        className="relative overflow-x-hidden border-y border-brand-red-dark/30 bg-gradient-to-br from-brand-red via-brand-red to-brand-red-dark text-white"
      >
        <div
          className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-black/20 blur-3xl"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        <div className="relative mx-auto max-w-6xl min-w-0 px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.28em] text-white/80">
              Proceso
            </p>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Cómo hacer un pedido
            </h2>
            <span
              className="mt-4 block h-1 w-14 rounded-full bg-white"
              aria-hidden
            />
            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
              Puedes reunir varios productos en una sola solicitud y enviárnosla
              por WhatsApp para confirmarla.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-2 min-[700px]:gap-5 lg:grid-cols-3 lg:gap-6">
            {orderSteps.map((item) => {
              const Icon = item.Icon;
              return (
                <li
                  key={item.step}
                  className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/20 bg-white/[0.08] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-md transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out will-change-transform hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.14] hover:shadow-[0_22px_56px_rgba(0,0,0,0.28)] min-[700px]:p-5 min-[700px]:max-lg:last:col-span-2 lg:p-7 lg:last:col-span-1"
                >
                  <div
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 transition-opacity duration-300 group-hover:opacity-80"
                    aria-hidden
                  />
                  <div className="relative flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/35 bg-white/10 text-white shadow-inner transition-colors duration-300 group-hover:border-white/50 group-hover:bg-white/15">
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-heading text-4xl leading-none text-white/25 transition-colors duration-300 group-hover:text-white/35 sm:text-5xl">
                        {item.step}
                      </span>
                      <h3 className="font-heading mt-2 text-base font-semibold tracking-tight text-white min-[700px]:text-base lg:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        {item.body}
                      </p>
                    </div>
                  </div>
                  <div
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <Link to="/catalogo" className={catalogCtaPrimary}>
              Ir al catálogo
            </Link>
            <button
              type="button"
              onClick={openPanel}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border-2 border-white/70 bg-transparent px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              <ShoppingBag className="size-4" aria-hidden />
              Ver mi pedido
            </button>
            <WhatsAppButton
              href={generalWhatsAppUrl()}
              variant="outline"
              className="border-white/70 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section
        className="overflow-x-hidden border-t border-brand-border bg-gradient-to-b from-brand-bg via-brand-bg to-brand-white"
      >
        <div className="mx-auto max-w-6xl min-w-0 px-4 py-12 sm:px-6 sm:py-16">
          <div className="relative overflow-hidden rounded-2xl border border-brand-border bg-brand-white/90 p-5 pb-8 shadow-sm ring-1 ring-brand-red/10 sm:p-7 sm:pb-10 lg:p-8 lg:pb-20">
            <div className="absolute left-5 top-0 h-1 w-16 -translate-y-px rounded-b-full bg-brand-red sm:left-7 lg:left-8" />
            <div
              className="pointer-events-none absolute right-4 top-5 z-0 hidden lg:block xl:right-6 xl:top-6 2xl:right-8"
              aria-hidden
            >
              <img
                src={publicAssetUrl("images/logos/logo-blanco.png")}
                alt=""
                aria-hidden
                width={210}
                height={210}
                className="w-[150px] opacity-[0.85] xl:w-[180px] xl:opacity-[0.85] 2xl:w-[210px] 2xl:opacity-[0.85]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="relative z-10 lg:max-w-[calc(100%-10rem)] xl:max-w-[calc(100%-12rem)] 2xl:max-w-[calc(100%-14rem)]">
            <SectionHeader
              eyebrow="Marca"
              accent
              title="Camisetas"
              subtitle="Viste la marca dentro y fuera del estudio sin perder identidad.."
            />
            </div>
            <div className="relative z-10 mt-2 lg:max-w-[calc(100%-12rem)] xl:max-w-[calc(100%-14rem)]">
              <ProductGrid
                products={merchandisingPreview}
                onOpenDetail={setSelectedProduct}
              />
            </div>
            <div className="relative z-10 mt-8 flex justify-center sm:mt-10 lg:absolute lg:bottom-6 lg:right-6 lg:mt-0 lg:justify-end xl:bottom-8 xl:right-8">
              <Link to="/merchandising" className={catalogCtaPrimary}>
                Ir a camisetas
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
