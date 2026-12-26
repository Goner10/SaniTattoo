/**
 * @typedef {{ mobile?: string, tablet?: string, desktop?: string }} BrandBannerSources
 * @typedef {{
 *   id: string
 *   name: string
 *   logo: string | null
 *   banner: string | null
 *   banners?: BrandBannerSources | null
 *   description: string
 *   needleLines?: {
 *     id: string
 *     label: string
 *     ranges?: { id: string; label: string }[]
 *   }[]
 * }} Brand */

/** @type {Brand[]} */
export const brands = [
  {
    id: "aloetattoo",
    name: "Aloe Tattoo",
    logo: "images/brands/aloe-tattoo.jfif",
    banner: "images/brands/aloe_tattoo.JPG",
    description:
      "",
  },
  {
    id: "biotatum",
    name: "BioTaTum Professional",
    logo: null,
    banner: "images/brands/biotatum-banner.png",
    description: "Línea profesional de productos para el cuidado del tatuaje.",
  },
  {
    id:"hornet",
    name: "Hornet",
    logo: "images/brands/",
    banner: "images/brands/hornet-hero.jpg",
    description: "Cuidados del tatuaje de la marca Hornet.",
  },
  {
    id:"proton",
    name: "Proton",
    logo: "images/brands/",
    banner: "images/brands/proton-banner.png",
    description: "Cuidados del tatuaje de la marca Proton.",
  },
  {
    id: "ghost-tattoo",
    name: "Ghost Wipes",
    logo: "images/brands/ghost-wipes.jpeg",
    banner: "images/brands/ghost.jpg",
    description: "Consumibles profesionales para estudios de tatuaje.",
  },
  {
    id: "tsunami",
    name: "Tsunami",
    logo: "images/brands/tsunami.png",
    banner: "images/brands/tsunami-banner.jpeg",
    description: "Agujas de la marca Tsunami.",
    needleLines: [
      { id: "rl", label: "RL" },
      { id: "rs", label: "RS" },
      { id: "m", label: "Magnum M" },
      { id: "cm", label: "Magnum Curva CM" },
    ],
  },
  {
    id: "emalla",
    name: "Emalla",
    logo: null,
    banner: null,
    description: "Cartuchos de agujas EMALLA para tatuaje profesional.",
    needleLines: [
      {
        id: "rl",
        label: "RL",
        ranges: [
          { id: "eliot", label: "Eliot" },
          { id: "eliot-micro-pmu", label: "Eliot Micro PMU" },
          { id: "special-stipple-shader", label: "Special Stipple Shader" },
        ],
      },
      {
        id: "rs",
        label: "RS",
        ranges: [{ id: "eliot", label: "Eliot" }],
      },
      {
        id: "m",
        label: "Magnum M",
        ranges: [
          { id: "eliot", label: "Eliot" },
          { id: "super-magnum", label: "Super Magnum" },
        ],
      },
      {
        id: "cm",
        label: "Magnum Curva CM",
        ranges: [
          { id: "eliot", label: "Eliot" },
          { id: "super-curved-magnum", label: "Super Curved Magnum" },
        ],
      },
    ],
  },
  {
    id: "shapu",
    name: "Shapu",
    logo: "images/brands/shapu-logo.png",
    banner: "images/brands/shapu.png",
    description: "Agujas de la marca Shapu.",
    needleLines: [
      { id: "rl", label: "RL" },
      { id: "rs", label: "RS" },
      { id: "m", label: "Magnum M" },
      { id: "rm", label: "Magnum Curva RM" },
    ],
  },
  {
    id:"black-mambo",
    name: "Black Mambo",
    logo: "images/brands/black-mambo-logo.png",
    banner: "images/brands/black-mambo-banner.png",
    description: "Agujas premium de la marca Black Mambo.",
    needleLines: [
      { id: "rlt", label: "RLT" },
      { id: "rs", label: "RS" },
      { id: "cm", label: "Magnum Curva CM" },
    ],
  },
  {
    id: "real-stencil-printer",
    name: "Real Stencil Printer",
    logo: "images/brands/real-stencil-logo.png",
    banner: "images/brands/real-stencil-banner.jpg",
    description: "Impresión de stencils para tatuajes.",
  },
  {
    id: "derm-x",
    name: "Derm-X",
    logo: "images/brands/derm-x.png",
    banner: "",
    description: "Cuidados del tatuaje de la marca Derm-X.",
  },
  {
    id:"yummy",
    name: "Yummy",
    logo: "images/brands/yummy-stencil-logo.png",
    banner: "images/brands/yummy1.jpeg",
    description: "Stencil para tatuajes de la marca Yummy.",
  },
  {
id:"eclipse",
name:"Eclipse Tattoo Ink",
logo:"images/brands/logo-eclipse.png",
banner:null,
description:"Tintas artísticas, pigmento y dibujo para tatuaje.",
  },
  {
    id:"vice-colors",
    name:"Vice Colors",
    logo:"images/brands/logo-vice.png",
    banner:null,
    description:"Tintas artísticas, pigmento y dibujo para tatuaje.",
  },
  {
    id:"hype-ink",
    name:"Hype Ink",
    logo:"images/brands/logo-hype.png",
    banner:null,
    description:"Tintas artísticas, pigmento y dibujo para tatuaje de la marca Hype Ink.",
  },
  {
    id:"spirit",
    name:"Spirit",
    logo:"images/brands/logo-spirit.png",
    banner:null,
    description:"Papel para tatuaje de la marca Spirit.",
  },
  {
    id:"blue-ice",
    name:"Blue Ice",
    logo:"images/brands/logo-blue-ice2.png",
    banner:null,
    description:"Crema de tatuajes de la marca Blue Ice.",
  },
  {
    id: "sanitattoo",
    name: "SANITATTOO",
    logo: "images/logos/logo_nuevo.png",
    banner: null,
    description: "Productos y merchandising de la marca SANITATTOO.",
  },
  {
    id: "generico",
    name: "Material profesional",
    logo: null,
    banner: "",
    description:
      "Material seleccionado para el trabajo diario en estudios de tatuaje.",
  },
];

export function getBrandById(id) {
  return brands.find((b) => b.id === id) ?? null;
}
