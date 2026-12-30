import assert from "node:assert/strict";
import { statSync } from "node:fs";
import test from "node:test";
import { getBrandById } from "./brands.js";
import { products } from "./products.js";
import { getProductPriceQuote } from "../utils/campaignPricing.js";
import { getPriceWithVat } from "../utils/formatPrice.js";
import { prepareOrderLine } from "../utils/orderList.js";
import { buildOrderMessage } from "../utils/orderMessage.js";
import { resolveOrderSummary } from "../utils/orderPricing.js";
import { findVariantIdentity } from "../utils/variantIdentity.js";

const emalla = products.filter((product) => product.brand === "emalla");

const expectedGroups = {
  "rl|eliot": [8, 18],
  "rl|eliot-micro-pmu": [2, 9],
  "rl|special-stipple-shader": [3, 3],
  "rs|eliot": [6, 10],
  "m|eliot": [9, 17],
  "m|super-magnum": [2, 2],
  "cm|eliot": [10, 18],
  "cm|super-curved-magnum": [2, 2],
};

const expectedByConfiguration = new Map([
  ["rl|eliot|1RL", [21, "1001RL|1201RL"]],
  ["rl|eliot|3RL", [21, "0603RL|1003RL|1203RL"]],
  ["rl|eliot|5RL", [21, "0805RL|1005RL|12005RL"]],
  ["rl|eliot|7RL", [23.45, "0807RL|1007RL|1207RL"]],
  ["rl|eliot|9RL", [23.45, "0809RL|1009RL|1209RL"]],
  ["rl|eliot|11RL", [26.75, "1011RL|1211RL"]],
  ["rl|eliot|14RL", [26.75, "1214RL"]],
  ["rl|eliot|18RL", [28.51, "1018RL"]],
  ["rl|eliot-micro-pmu|1RL", [22.56, "0401RLMT|0601RLMT|0801RLMT|1001RLLT|1201RLLT"]],
  ["rl|eliot-micro-pmu|3RL", [22.56, "0403RLLT|0603RLLT|0803RLLT|1003RLLT"]],
  ["rl|special-stipple-shader|3 grupos de 3RL", [32, "1003RLLX3"]],
  ["rl|special-stipple-shader|5 grupos de 3RL", [37, "0803RLLX5"]],
  ["rl|special-stipple-shader|6 grupos de 3RL", [39, "1003RLLX6"]],
  ["rs|eliot|3RS", [21.07, "1203RS"]],
  ["rs|eliot|5RS", [21.07, "1005RS|1205RS"]],
  ["rs|eliot|7RS", [23.55, "1007RS|1207RS"]],
  ["rs|eliot|9RS", [23.55, "1009RS|1209RS"]],
  ["rs|eliot|11RS", [26.86, "1211RS"]],
  ["rs|eliot|14RS", [26.86, "1014RS|1214RS"]],
  ["m|eliot|5M", [23.96, "1005M|1205M"]],
  ["m|eliot|7M", [23.55, "1007M|1207M"]],
  ["m|eliot|9M", [23.55, "1009M|1209M"]],
  ["m|eliot|11M", [26.78, "1011M|1211M"]],
  ["m|eliot|13M", [26.78, "1013M|1213M"]],
  ["m|eliot|15M", [26.78, "1015M|1215M"]],
  ["m|eliot|19M", [28.92, "1019M|1219M"]],
  ["m|eliot|23M", [30.5, "1023M|1223M"]],
  ["m|eliot|27M", [30.57, "1027M"]],
  ["m|super-magnum|35MG · Long Taper", [24, "1235MG · Long Taper"]],
  ["m|super-magnum|45MG · Long Taper", [27, "1245MG · Long Taper"]],
  ["cm|eliot|5CM", [23.47, "1005CM|1205CM"]],
  ["cm|eliot|7CM", [23.47, "1007CM|1207CM"]],
  ["cm|eliot|9CM", [23.47, "1009CM|1209CM"]],
  ["cm|eliot|11CM", [26.86, "1011CM|1211CM"]],
  ["cm|eliot|13CM", [26.86, "1013CM|1213CM"]],
  ["cm|eliot|15CM", [26.86, "1015CM|1215CM"]],
  ["cm|eliot|17CM", [28.92, "1017CM"]],
  ["cm|eliot|19CM", [30.12, "1019CM|1219CM"]],
  ["cm|eliot|23CM", [30.12, "1023CM|1223CM"]],
  ["cm|eliot|27CM", [30.12, "1027CM"]],
  ["cm|super-curved-magnum|41CM · Long Taper", [26, "1041CM · Long Taper"]],
  ["cm|super-curved-magnum|49CM · Medium Taper", [28, "1049CM · Medium Taper"]],
]);

test("EMALLA registra las líneas y gamas solicitadas", () => {
  const brand = getBrandById("emalla");
  assert.equal(brand?.name, "EMALLA");
  assert.deepEqual(
    brand?.needleLines.map((line) => [
      line.id,
      line.ranges?.map((range) => range.id) ?? [],
    ]),
    [
      ["rl", ["eliot", "eliot-micro-pmu", "special-stipple-shader"]],
      ["rs", ["eliot"]],
      ["m", ["eliot", "super-magnum"]],
      ["cm", ["eliot", "super-curved-magnum"]],
    ],
  );
});

test("EMALLA contiene 42 productos y 79 variantes", () => {
  assert.equal(emalla.length, 42);
  assert.equal(emalla.reduce((sum, product) => sum + product.variants.length, 0), 79);
  assert.equal(
    emalla.every(
      (product) =>
        product.taxStatus == null &&
        product.priceIncludesVat !== true &&
        Boolean(product.needleRange) &&
        Boolean(product.needleRangeLabel) &&
        Boolean(product.configuration) &&
        Boolean(product.unit),
    ),
    true,
  );

  for (const [group, [productCount, variantCount]] of Object.entries(expectedGroups)) {
    const [line, range] = group.split("|");
    const matching = emalla.filter(
      (product) => product.needleLine === line && product.needleRange === range,
    );
    assert.equal(matching.length, productCount, `${group}: productos`);
    assert.equal(
      matching.reduce((sum, product) => sum + product.variants.length, 0),
      variantCount,
      `${group}: variantes`,
    );
  }
});

test("EMALLA asigna la foto y la galería exactas por línea y gama", () => {
  const expectedPhotos = {
    "rl|eliot": ["eliot-round"],
    "rs|eliot": ["eliot-round"],
    "m|eliot": ["eliot-magnum"],
    "cm|eliot": ["eliot-magnum"],
    "rl|eliot-micro-pmu": ["micro-pmu", "micro-pmu-detalle"],
    "rl|special-stipple-shader": ["stipple-shader", "stipple-shader-detalle"],
    "m|super-magnum": ["super-magnum"],
    "cm|super-curved-magnum": ["super-magnum"],
  };
  const paths = new Set();
  for (const product of emalla) {
    const key = `${product.needleLine}|${product.needleRange}`;
    const photos = expectedPhotos[key].map((file) => `images/productos/emalla-${file}.png`);
    assert.equal(product.image, photos[0], product.id);
    assert.equal(product.imageSquare || product.image, photos[0], product.id);
    assert.deepEqual(product.gallery ?? [product.image], photos, product.id);
    assert.match(product.alt, /EMALLA/);
    assert.doesNotMatch(product.alt, /\d|próximamente/i);
    for (const path of photos) paths.add(path);
  }
  assert.equal(paths.size, 7);
  for (const path of paths) {
    assert.ok(statSync(new URL(`../../public/${path}`, import.meta.url)).size > 0, path);
  }
});

test("referencias y precios EMALLA coinciden con el documento", () => {
  assert.equal(expectedByConfiguration.size, emalla.length);
  for (const product of emalla) {
    const key = [product.needleLine, product.needleRange, product.configuration].join("|");
    const expected = expectedByConfiguration.get(key);
    assert.ok(expected, `Configuración no esperada: ${key}`);
    assert.equal(product.price, expected[0], `${key}: precio`);
    assert.equal(
      product.variants.map((variant) => variant.label).join("|"),
      expected[1],
      `${key}: referencias`,
    );
    assert.equal(
      product.variants.every((variant) => variant.price === product.price),
      true,
      `${key}: precio de variantes`,
    );
  }
  assert.equal(
    emalla.some((product) =>
      product.variants.some((variant) => variant.label === "12005RL"),
    ),
    true,
  );
});

test("ids, slugs y SKU de EMALLA son únicos", () => {
  assert.equal(new Set(emalla.map((product) => product.id)).size, emalla.length);
  assert.equal(new Set(emalla.map((product) => product.slug)).size, emalla.length);
  const skus = emalla.flatMap((product) => [
    product.sku,
    ...product.variants.map((variant) => variant.sku),
  ]);
  assert.equal(new Set(skus).size, skus.length);
  assert.equal(skus.every((sku) => sku.startsWith("SAN-")), true);
});

test("EMALLA usa precios base sin IVA, igual que Tsunami y Shapu", () => {
  const tsunami = products.find((product) => product.id === "aguja-rl-1rl");
  const shapu = products.find((product) => product.id === "shapu-rl-1rl");
  const tsunamiQuote = getProductPriceQuote(tsunami, null);
  const shapuQuote = getProductPriceQuote(shapu, null);

  assert.equal(tsunamiQuote.taxStatus, "excluded");
  assert.equal(shapuQuote.taxStatus, "excluded");
  assert.equal(tsunamiQuote.priceIncludesVat, false);
  assert.equal(shapuQuote.priceIncludesVat, false);

  for (const product of emalla) {
    const card = getProductPriceQuote(product, null);
    assert.equal(card.taxStatus, "excluded", product.id);
    assert.equal(card.priceIncludesVat, false, product.id);
    assert.equal(card.base, product.price, `${product.id}: base`);
    assert.equal(card.final, product.price, `${product.id}: final`);
    assert.equal(card.showFrom, true, `${product.id}: desde`);
    assert.equal(
      card.finalWithVat,
      getPriceWithVat(product.price, { priceIncludesVat: false }),
      `${product.id}: IVA`,
    );

    for (const variant of product.variants) {
      const identity = findVariantIdentity(product, variant.id);
      const detail = getProductPriceQuote(product, null, { variant: identity });
      assert.equal(detail.showFrom, false, `${product.id}/${variant.id}: desde`);
      assert.equal(detail.final, variant.price, `${product.id}/${variant.id}: base`);
      assert.equal(
        detail.finalWithVat,
        getPriceWithVat(variant.price, { priceIncludesVat: false }),
        `${product.id}/${variant.id}: IVA`,
      );
    }
  }

  const eliot5m = emalla.find((product) => product.id === "emalla-eliot-m-5m");
  const card5m = getProductPriceQuote(eliot5m, null);
  const variant5m = getProductPriceQuote(eliot5m, null, {
    variant: findVariantIdentity(eliot5m, "1005m"),
  });
  assert.equal(eliot5m.price, 23.96);
  assert.equal(card5m.final, 23.96);
  assert.equal(card5m.finalWithVat, 28.99);
  assert.equal(variant5m.final, 23.96);
  assert.equal(variant5m.finalWithVat, 28.99);
});

test("el pedido exige variante y separa referencias EMALLA", () => {
  const product = emalla.find((item) => item.id === "emalla-eliot-rl-3rl");
  const incomplete = prepareOrderLine(product, null, 1, findVariantIdentity);
  assert.deepEqual(incomplete, { ok: false, reason: "variant" });

  const summary = resolveOrderSummary(
    [
      { productId: product.id, variantId: "0603rl", quantity: 1 },
      { productId: product.id, variantId: "1003rl", quantity: 2 },
    ],
    products,
    [],
  );
  assert.equal(summary.lines.length, 2);
  assert.deepEqual(
    summary.lines.map((line) => [line.variantLabel, line.unitNetCents]),
    [
      ["0603RL", 2100],
      ["1003RL", 2100],
    ],
  );
  assert.equal(summary.knownTotalCents, 6300);
  assert.equal(summary.hasUnspecifiedTax, false);
  assert.equal(summary.lines.every((line) => line.taxStatus === "excluded"), true);
  const message = buildOrderMessage(summary);
  assert.match(message, /\*Precios sin IVA\*/);
  assert.match(message, /\*Total sin IVA: 63,00\s€\*/);
  assert.doesNotMatch(message, /IVA pendiente de confirmar/);
});

test("añadir una variante EMALLA al pedido conserva referencia, cantidad y base", () => {
  const product = emalla.find((item) => item.id === "emalla-eliot-m-5m");
  const prepared = prepareOrderLine(product, "1005m", 3, findVariantIdentity);
  assert.equal(prepared.ok, true);
  assert.equal(prepared.line.productId, product.id);
  assert.equal(prepared.line.variantId, "1005m");
  assert.equal(prepared.line.quantity, 3);

  const summary = resolveOrderSummary([prepared.line], products, []);
  assert.equal(summary.lines.length, 1);
  assert.equal(summary.lines[0].variantLabel, "1005M");
  assert.equal(summary.lines[0].quantity, 3);
  assert.equal(summary.lines[0].unitNetCents, 2396);
  assert.equal(summary.lines[0].subtotalNetCents, 7188);
  assert.equal(summary.knownTotalCents, 7188);
  assert.equal(summary.lines[0].taxStatus, "excluded");
});
