import { MetadataRoute } from "next";
const base = "https://calculadoras-gratis.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const tools = ["prestamo", "hipoteca", "interes", "imc", "edad", "porcentaje", "iva", "converter", "nomina", "finiquito"];
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    ...tools.map(t => ({ url: `${base}/${t}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
