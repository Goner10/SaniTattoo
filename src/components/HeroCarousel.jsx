import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { publicAssetUrl } from "../utils/publicAsset.js";

const AUTOPLAY_MS = 5500;

/**
 * Los cuatro banners comparten una proporción aproximada de 2,59:1. Se usa el
 * mismo recurso en todos los breakpoints para no alterar su composición.
 */
const SLIDES = [
  {
    id: "emalla",
    image: "images/placeholders/emalla-banner.jpeg",
    imageAlt: "Emalla, cartuchos de agujas premium para tatuaje",
    dotLabel: "Mostrar banner de Emalla",
    to: "/catalogo?brand=emalla",
    linkLabel: "Ver agujas EMALLA en el catálogo",
  },
  {
    id: "aloe-tattoo",
    image: "images/placeholders/aloe-tattoo-banner.jpeg",
    imageAlt: "Aloe Tattoo, productos profesionales para tatuaje",
    dotLabel: "Mostrar banner de Aloe Tattoo",
    to: "/catalogo?brand=aloetattoo",
    linkLabel: "Ver productos Aloe Tattoo en el catálogo",
  },
  {
    id: "tsunami",
    image: "images/placeholders/tsunami-banner.jpeg",
    imageAlt: "Tsunami Needles, cartuchos de agujas para tatuaje",
    dotLabel: "Mostrar banner de Tsunami",
    to: "/catalogo?brand=tsunami",
    linkLabel: "Ver productos Tsunami en el catálogo",
  },
  {
    id: "black-mambo",
    image: "images/placeholders/black-mambo-banner.jpeg",
    imageAlt: "Black Mambo, cartuchos de agujas premium para tatuaje",
    dotLabel: "Mostrar banner de Black Mambo",
    to: "/catalogo?brand=black-mambo",
    linkLabel: "Ver productos Black Mambo en el catálogo",
  },
];

function BannerImage({ slide, active, eager }) {
  const image = (
    <img
      src={publicAssetUrl(slide.image)}
      alt={slide.imageAlt}
      width={slide.id === "emalla" || slide.id === "aloe-tattoo" ? 1600 : 1400}
      height={slide.id === "emalla" ? 617 : slide.id === "aloe-tattoo" ? 616 : 540}
      className="block h-full w-full object-cover object-center sm:object-contain"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );

  if (!slide.to) return image;

  return (
    <Link
      to={slide.to}
      aria-label={slide.linkLabel}
      tabIndex={active ? 0 : -1}
      className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand-red"
    >
      {image}
    </Link>
  );
}

export default function HeroCarousel() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = SLIDES.length;

  const goTo = useCallback(
    (next) => setIndex(((next % count) + count) % count),
    [count],
  );

  const goPrev = useCallback(() => {
    setIndex((current) => (current - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setIndex((current) => (current + 1) % count);
  }, [count]);

  useEffect(() => {
    if (reduceMotion || paused) return undefined;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [goNext, paused, reduceMotion]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <section
      className="overflow-x-hidden border-b border-brand-border bg-brand-bg py-3 sm:py-5 lg:py-0"
      aria-roledescription="carrusel"
      aria-label="Banners de marcas SANITATTOO"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:max-w-none lg:px-0">
        <div className="relative aspect-[1600/617] w-full">
          <div className="absolute -inset-x-3 -inset-y-3 overflow-hidden rounded-none bg-brand-black shadow-none sm:inset-0 sm:rounded-xl sm:shadow-[0_8px_28px_rgba(5,5,5,0.12)] lg:rounded-none lg:shadow-none">
          <motion.div
            className="flex h-full will-change-transform"
            animate={{ x: `-${index * 100}%` }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.55, ease: [0.32, 0.72, 0, 1] }
            }
            aria-live={paused ? "polite" : "off"}
          >
            {SLIDES.map((slide, slideIndex) => {
              const active = slideIndex === index;
              return (
                <div
                  key={slide.id}
                  id={`home-banner-${slide.id}`}
                  className="h-full w-full max-w-full shrink-0 basis-full"
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${slideIndex + 1} de ${count}`}
                  aria-hidden={!active}
                >
                  <BannerImage
                    slide={slide}
                    active={active}
                    eager={slideIndex === 0}
                  />
                </div>
              );
            })}
          </motion.div>

          <button
            type="button"
            onClick={goPrev}
            className="absolute left-1.5 top-1/2 z-20 flex min-h-8 min-w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/45 p-1.5 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red sm:left-3 sm:min-h-10 sm:min-w-10 sm:p-2.5"
            aria-label="Banner anterior"
          >
            <ChevronLeft className="size-4 sm:size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-1.5 top-1/2 z-20 flex min-h-8 min-w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-black/45 p-1.5 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-black/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red sm:right-3 sm:min-h-10 sm:min-w-10 sm:p-2.5"
            aria-label="Banner siguiente"
          >
            <ChevronRight className="size-4 sm:size-5" aria-hidden />
          </button>

          <div
            className="absolute bottom-1.5 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/45 px-2 py-1.5 backdrop-blur-sm sm:bottom-3 sm:gap-2 sm:px-2.5 sm:py-2"
            role="tablist"
            aria-label="Seleccionar banner"
          >
            {SLIDES.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={slideIndex === index}
                aria-controls={`home-banner-${slide.id}`}
                aria-label={slide.dotLabel}
                onClick={() => goTo(slideIndex)}
                className={[
                  "h-1.5 rounded-full transition-[width,background-color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-2",
                  slideIndex === index
                    ? "w-5 bg-brand-red sm:w-7"
                    : "w-1.5 bg-white/75 hover:bg-white sm:w-2",
                ].join(" ")}
              />
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
