import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CampaignNotice from "../components/CampaignNotice.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import ProductModal from "../components/ProductModal.jsx";
import { useCampaignState } from "../context/campaignState.js";
import { brands, getBrandById } from "../data/brands.js";
import { categories } from "../data/categories.js";
import { getCatalogProducts } from "../data/products.js";

const PAGE_SIZE = 12;

const loadMoreButtonClass =
  "rounded-lg border-2 border-[#C1121F] bg-[#C1121F] px-8 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-[#C1121F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1121F]";

const filterBtnBase =
  "w-full rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

const filterBtnActive =
  "border-brand-red bg-brand-red text-brand-white hover:bg-brand-red-dark";

const filterBtnIdle =
  "border-brand-border bg-brand-white text-brand-black hover:border-brand-red/35 hover:bg-brand-bg";

const lineChipBase =
  "shrink-0 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

/**
 * @param {{
 *   brandName: string
 *   lineId: string
 *   onLineChange: (lineId: string) => void
 *   needleLines: { id: string; label: string }[]
 * }} props
 */
function CatalogNeedleLineFilter({
  brandName,
  lineId,
  onLineChange,
  needleLines,
}) {
  const options = [{ id: "all", label: "Todas" }, ...needleLines];

  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-muted">
        Línea
      </p>
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]"
        role="group"
        aria-label={
          brandName
            ? `Filtrar por línea ${brandName}`
            : "Filtrar por línea de aguja"
        }
      >
        {options.map((line) => (
          <button
            key={line.id}
            type="button"
            onClick={() => onLineChange(line.id)}
            className={[
              lineChipBase,
              lineId === line.id ? filterBtnActive : filterBtnIdle,
            ].join(" ")}
            aria-pressed={lineId === line.id}
          >
            {line.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * @param {{
 *   brandName: string
 *   rangeId: string
 *   onRangeChange: (rangeId: string) => void
 *   needleRanges: { id: string; label: string }[]
 * }} props
 */
function CatalogNeedleRangeFilter({
  brandName,
  rangeId,
  onRangeChange,
  needleRanges,
}) {
  const options = [{ id: "all", label: "Todas" }, ...needleRanges];

  return (
    <div className="mb-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-muted">
        Gama
      </p>
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]"
        role="group"
        aria-label={`Filtrar por gama ${brandName}`}
      >
        {options.map((range) => (
          <button
            key={range.id}
            type="button"
            onClick={() => onRangeChange(range.id)}
            className={[
              lineChipBase,
              rangeId === range.id ? filterBtnActive : filterBtnIdle,
            ].join(" ")}
            aria-pressed={rangeId === range.id}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function getNeedleRanges(needleLines, lineId) {
  if (lineId === "all") return [];
  return needleLines.find((line) => line.id === lineId)?.ranges ?? [];
}

function CatalogBrandBanner({ brandId }) {
  const brand = getBrandById(brandId);
  if (!brand || brandId === "all") return null;

  return (
    <div className="mb-8 rounded-2xl border border-brand-border bg-brand-white p-5 shadow-[0_6px_28px_rgba(5,5,5,0.06)] sm:p-6">
      <p className="font-heading text-lg font-bold text-brand-black sm:text-xl">
        {brand.name}
      </p>
    </div>
  );
}

export default function Catalog() {
  const { announcement } = useCampaignState();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [brandId, setBrandId] = useState("all");
  const [lineId, setLineId] = useState("all");
  const [rangeId, setRangeId] = useState("all");
  const [selected, setSelected] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const resultsTopRef = useRef(null);

  const scrollToResults = () => {
    requestAnimationFrame(() => {
      resultsTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const catalogProducts = useMemo(() => getCatalogProducts(), []);

  const brandsInCatalog = useMemo(() => {
    const idsWithProducts = new Set(catalogProducts.map((p) => p.brand));
    return brands.filter(
      (b) =>
        b.id !== "sanitattoo" &&
        (idsWithProducts.has(b.id) || Boolean(b.banner)),
    );
  }, [catalogProducts]);

  const catalogBrandIds = useMemo(
    () => new Set(brandsInCatalog.map((b) => b.id)),
    [brandsInCatalog],
  );

  const selectedBrand = useMemo(
    () => (brandId === "all" ? null : getBrandById(brandId)),
    [brandId],
  );

  const selectedBrandNeedleLines = selectedBrand?.needleLines ?? [];
  const hasNeedleLines = selectedBrandNeedleLines.length > 0;
  const selectedLineNeedleRanges = getNeedleRanges(
    selectedBrandNeedleLines,
    lineId,
  );
  const hasNeedleRanges = selectedLineNeedleRanges.length > 1;

  const syncCatalogSearchParams = (
    nextBrand,
    nextLine,
    nextRange,
    needleLines = [],
  ) => {
    const params = new URLSearchParams(searchParams);
    if (nextBrand !== "all") params.set("brand", nextBrand);
    else params.delete("brand");

    const validLineIds = new Set(needleLines.map((line) => line.id));
    if (
      nextBrand !== "all" &&
      nextLine !== "all" &&
      validLineIds.has(nextLine)
    ) {
      params.set("line", nextLine);
    } else {
      params.delete("line");
    }

    const validRanges = getNeedleRanges(needleLines, nextLine);
    const validRangeIds = new Set(validRanges.map((range) => range.id));
    if (
      validRanges.length > 1 &&
      nextRange !== "all" &&
      validRangeIds.has(nextRange)
    ) {
      params.set("range", nextRange);
    } else {
      params.delete("range");
    }
    setSearchParams(params, { replace: true });
  };

  const applyBrand = (nextBrand) => {
    const brand = nextBrand === "all" ? null : getBrandById(nextBrand);
    const validLineIds = new Set((brand?.needleLines ?? []).map((line) => line.id));
    const nextLine =
      nextBrand !== "all" && lineId !== "all" && validLineIds.has(lineId)
        ? lineId
        : "all";
    const nextNeedleRanges = getNeedleRanges(brand?.needleLines ?? [], nextLine);
    const validRangeIds = new Set(nextNeedleRanges.map((range) => range.id));
    const nextRange =
      nextNeedleRanges.length > 1 &&
      rangeId !== "all" &&
      validRangeIds.has(rangeId)
        ? rangeId
        : "all";

    setBrandId(nextBrand);
    setLineId(nextLine);
    setRangeId(nextRange);
    syncCatalogSearchParams(
      nextBrand,
      nextLine,
      nextRange,
      brand?.needleLines ?? [],
    );
    setMobileFiltersOpen(false);
    scrollToResults();
  };

  const applyCategory = (nextCategory) => {
    setCategoryId(nextCategory);
    setMobileFiltersOpen(false);
    scrollToResults();
  };

  const applyLine = (nextLine) => {
    const nextNeedleRanges = getNeedleRanges(selectedBrandNeedleLines, nextLine);
    const validRangeIds = new Set(nextNeedleRanges.map((range) => range.id));
    const nextRange =
      nextNeedleRanges.length > 1 &&
      rangeId !== "all" &&
      validRangeIds.has(rangeId)
        ? rangeId
        : "all";
    setLineId(nextLine);
    setRangeId(nextRange);
    syncCatalogSearchParams(
      brandId,
      nextLine,
      nextRange,
      selectedBrandNeedleLines,
    );
    scrollToResults();
  };

  const applyRange = (nextRange) => {
    setRangeId(nextRange);
    syncCatalogSearchParams(
      brandId,
      lineId,
      nextRange,
      selectedBrandNeedleLines,
    );
    scrollToResults();
  };

  useEffect(() => {
    const brandParam = searchParams.get("brand");
    const resolvedBrand =
      brandParam && catalogBrandIds.has(brandParam) ? brandParam : "all";
    setBrandId(resolvedBrand);

    const brand = resolvedBrand === "all" ? null : getBrandById(resolvedBrand);
    const validLineIds = new Set((brand?.needleLines ?? []).map((line) => line.id));
    const lineParam = searchParams.get("line");

    const resolvedLine =
      lineParam && validLineIds.has(lineParam) ? lineParam : "all";
    setLineId(resolvedLine);

    const validRanges = getNeedleRanges(brand?.needleLines ?? [], resolvedLine);
    const validRangeIds = new Set(validRanges.map((range) => range.id));
    const rangeParam = searchParams.get("range");
    setRangeId(
      validRanges.length > 1 && rangeParam && validRangeIds.has(rangeParam)
        ? rangeParam
        : "all",
    );
  }, [searchParams, catalogBrandIds]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, categoryId, brandId, lineId, rangeId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogProducts.filter((p) => {
      if (categoryId !== "all" && p.category !== categoryId) return false;
      if (brandId !== "all" && p.brand !== brandId) return false;
      if (
        hasNeedleLines &&
        lineId !== "all" &&
        p.needleLine !== lineId
      ) {
        return false;
      }
      if (
        hasNeedleRanges &&
        rangeId !== "all" &&
        p.needleRange !== rangeId
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.sku,
        p.name,
        p.shortDescription,
        p.description,
        p.configuration,
        p.needleRangeLabel,
        ...(p.variants ?? []).flatMap((variant) => [
          variant.label,
          variant.sku,
        ]),
        ...(p.tags ?? []),
        getBrandById(p.brand)?.name ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [
    catalogProducts,
    query,
    categoryId,
    brandId,
    lineId,
    rangeId,
    hasNeedleLines,
    hasNeedleRanges,
  ]);

  const hasFilters =
    categoryId !== "all" ||
    brandId !== "all" ||
    query.trim() !== "" ||
    (hasNeedleLines && lineId !== "all") ||
    (hasNeedleRanges && rangeId !== "all");

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (categoryId !== "all") count += 1;
    if (brandId !== "all") count += 1;
    if (hasNeedleLines && lineId !== "all") count += 1;
    if (hasNeedleRanges && rangeId !== "all") count += 1;
    if (query.trim() !== "") count += 1;
    return count;
  }, [
    categoryId,
    brandId,
    hasNeedleLines,
    lineId,
    hasNeedleRanges,
    rangeId,
    query,
  ]);

  const count = filtered.length;
  const shown = Math.min(visibleCount, count);
  const rangeLabel =
    count === 0
      ? "No hay productos que coincidan"
      : count === 1
        ? "Mostrando 1 de 1 producto"
        : `Mostrando ${shown} de ${count} productos`;
  const visibleProducts = filtered.slice(0, visibleCount);
  const showLoadMore = count >= PAGE_SIZE && visibleCount < count;

  const clearFilters = () => {
    setQuery("");
    setCategoryId("all");
    setBrandId("all");
    setLineId("all");
    setRangeId("all");
    setSearchParams({}, { replace: true });
    setMobileFiltersOpen(false);
    scrollToResults();
  };

  const sidebarFilters = (
    <aside className="min-w-0 space-y-6">
      <label className="block w-full min-w-0">
        <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-brand-muted">
          Buscar
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nombre, descripción o etiquetas…"
          className="w-full rounded-lg border-2 border-brand-border bg-brand-bg/50 px-4 py-3 text-sm text-brand-black placeholder:text-brand-muted focus-visible:border-brand-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/20"
        />
      </label>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-muted">
          Categoría
        </p>
        <div className="space-y-1.5" role="group" aria-label="Filtrar por categoría">
          <button
            type="button"
            onClick={() => applyCategory("all")}
            className={[
              filterBtnBase,
              categoryId === "all" ? filterBtnActive : filterBtnIdle,
            ].join(" ")}
          >
            Todas las categorías
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => applyCategory(c.id)}
              className={[
                filterBtnBase,
                categoryId === c.id ? filterBtnActive : filterBtnIdle,
              ].join(" ")}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-brand-muted">
          Marca
        </p>
        <div className="space-y-1.5" role="group" aria-label="Filtrar por marca">
          <button
            type="button"
            onClick={() => applyBrand("all")}
            className={[
              filterBtnBase,
              brandId === "all" ? filterBtnActive : filterBtnIdle,
            ].join(" ")}
          >
            Todas las marcas
          </button>
          {brandsInCatalog.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => applyBrand(b.id)}
              className={[
                filterBtnBase,
                brandId === b.id ? filterBtnActive : filterBtnIdle,
              ].join(" ")}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      {hasFilters ? (
        <button
          type="button"
          className="w-full rounded-lg border border-brand-border bg-brand-bg px-3 py-2.5 text-sm font-semibold text-brand-red transition-colors hover:border-brand-red/35 hover:bg-brand-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
          onClick={clearFilters}
        >
          Limpiar filtros
        </button>
      ) : null}
    </aside>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-brand-bg via-brand-bg to-brand-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 2xl:max-w-[1500px]">
        <header className="max-w-3xl">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
            Catálogo
          </p>
          <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight text-brand-black sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            Catálogo
          </h1>
          <span
            className="mt-4 block h-1 w-14 rounded-full bg-brand-red"
            aria-hidden
          />
          <p className="mt-4 text-sm font-normal leading-relaxed text-brand-muted sm:text-base">
            Busca, filtra por categoría o marca y abre la ficha para ver
            detalle. Cada producto incluye acceso directo a WhatsApp.
          </p>
        </header>

        <CampaignNotice campaign={announcement} />

        <div className="mt-8 lg:hidden">
          <button
            type="button"
            aria-expanded={mobileFiltersOpen}
            aria-controls="catalog-mobile-filters"
            onClick={() => setMobileFiltersOpen((open) => !open)}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-brand-border bg-brand-white px-4 py-3.5 text-sm font-semibold text-brand-black shadow-[0_4px_20px_rgba(5,5,5,0.05)] transition-colors hover:border-brand-red/30 hover:bg-brand-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <SlidersHorizontal
                className="size-4 shrink-0 text-brand-red"
                aria-hidden
              />
              <span>
                {activeFilterCount > 0 ? "Filtros activos" : "Filtros"}
              </span>
              {activeFilterCount > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1.5 text-[0.6875rem] font-bold text-brand-white">
                  {activeFilterCount}
                </span>
              ) : null}
            </span>
            <ChevronDown
              className={[
                "size-5 shrink-0 text-brand-muted transition-transform duration-200",
                mobileFiltersOpen ? "rotate-180" : "",
              ].join(" ")}
              aria-hidden
            />
          </button>
          {mobileFiltersOpen ? (
            <div
              id="catalog-mobile-filters"
              className="mt-3 rounded-2xl border border-brand-border bg-brand-white p-5 shadow-[0_6px_28px_rgba(5,5,5,0.05)] sm:p-6"
            >
              {sidebarFilters}
            </div>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:items-start lg:gap-10 2xl:gap-8">
          <div className="hidden rounded-2xl border border-brand-border bg-brand-white p-5 shadow-[0_6px_28px_rgba(5,5,5,0.05)] sm:p-6 lg:block lg:sticky lg:top-28 lg:w-72 lg:shrink-0 xl:w-80">
            {sidebarFilters}
          </div>

          <div className="min-w-0 flex-1">
            <div ref={resultsTopRef} className="scroll-mt-28">
              <p
                className="mb-6 text-sm font-semibold text-brand-black"
                role="status"
                aria-live="polite"
              >
                {rangeLabel}
              </p>
            </div>

            {brandId !== "all" ? (
              <CatalogBrandBanner brandId={brandId} />
            ) : null}

            {hasNeedleLines ? (
              <CatalogNeedleLineFilter
                brandName={selectedBrand?.name ?? ""}
                lineId={lineId}
                onLineChange={applyLine}
                needleLines={selectedBrandNeedleLines}
              />
            ) : null}

            {hasNeedleRanges ? (
              <CatalogNeedleRangeFilter
                brandName={selectedBrand?.name ?? ""}
                rangeId={rangeId}
                onRangeChange={applyRange}
                needleRanges={selectedLineNeedleRanges}
              />
            ) : null}

            <ProductGrid
              products={visibleProducts}
              onOpenDetail={setSelected}
              gridClassName="2xl:grid-cols-4 2xl:gap-4"
            />
            {showLoadMore ? (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  className={loadMoreButtonClass}
                  onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                >
                  Ver más productos
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
