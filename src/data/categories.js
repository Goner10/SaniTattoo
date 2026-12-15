/** @typedef {{ id: string, name: string, description: string }} Category */

/** @type {Category[]} */
export const categories = [
  {
    id: "material-sanitario",
    name: "Material sanitario",
    description: "Consumibles y material diario para el trabajo en estudio.",
  },
  {
    id: "esterilizacion",
    name: "Esterilización",
    description:
      "Productos para limpieza, desinfección y gestión segura del material.",
  },
  {
    id: "cuidados-tatuaje",
    name: "Cuidados tatuaje",
    description:
      "Aftercare, preparación y productos especializados para la piel tatuada.",
  },
  {
    id: "agujas",
    name: "Agujas",
    description:
      "Agujas y accesorios para tatuaje.",
  },
  {
    id:"tintas-homologadas",
    name:"Tintas homologadas en España",
    description:"Tintas homologadas en España para tatuaje.",
  },
  {
    id:"tintas-artisticas",
    name:"Tintas artísticas, pigmento y dibujo",
    description:"Tintas artísticas, pigmento y dibujo para tatuaje.",
  },
  {
    id:"mobiliario",
    name:"Mobiliario",
    description:"Mobiliario para tatuaje.",
  }
];

export function getCategoryById(id) {
  return categories.find((c) => c.id === id) ?? null;
}
