import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const siteUrl = "https://calculadoras-gratis.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Calculadoras Gratis — Financieras, IMC, Préstamos y Más",
    template: "%s | Calculadoras Gratis",
  },
  description:
    "Calculadoras online gratis: préstamos, hipotecas, interés compuesto, IMC, edad, porcentaje, IVA y más. Sin registro. Resultados al instante.",
  keywords: [
    "calculadora de préstamo", "calculadora hipoteca", "interés compuesto",
    "calculadora IMC", "calculadora de edad", "calculadora de porcentaje",
    "calculadora IVA México", "calculadora financiera online", "calculadoras gratis",
  ],
  authors: [{ name: "CalculadorasGratis" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Calculadoras Gratis — Financieras, IMC, Préstamos y Más",
    description: "Calculadoras online gratis. Préstamos, hipotecas, IMC, edad, IVA y más. Sin registro.",
    type: "website",
    url: siteUrl,
    siteName: "CalculadorasGratis",
    locale: "es_MX",
  },
  alternates: { canonical: siteUrl },
  verification: { google: "zel00yVDEZH37EwPriiDFQGBojDNpYQa5n5oz7KcpDc" },
};

const TOOLS = [
  { href: "/prestamo",   label: "Préstamo" },
  { href: "/hipoteca",   label: "Hipoteca" },
  { href: "/interes",    label: "Interés compuesto" },
  { href: "/imc",        label: "IMC" },
  { href: "/edad",       label: "Edad" },
  { href: "/porcentaje", label: "Porcentaje" },
  { href: "/iva",        label: "IVA" },
  { href: "/converter",  label: "Convertidor" },
  { href: "/nomina",     label: "Nómina ISR" },
  { href: "/finiquito",  label: "Finiquito" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8285676413297966"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col bg-gray-50">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "CalculadorasGratis",
            "url": siteUrl,
            "description": "Calculadoras online gratis: préstamos, hipotecas, interés compuesto, IMC, edad, porcentaje, IVA.",
            "applicationCategory": "FinanceApplication",
            "operatingSystem": "Any",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "MXN" },
            "featureList": [
              "Calculadora de préstamo", "Calculadora de hipoteca",
              "Interés compuesto", "IMC", "Calculadora de edad",
              "Calculadora de porcentaje", "Calculadora de IVA",
              "Convertidor de unidades"
            ]
          })}}
        />

        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="text-2xl">🧮</span>
              <span style={{ color: "var(--primary)" }}>Calculadoras</span>
              <span className="text-gray-800">Gratis</span>
            </Link>
            <nav className="hidden md:flex items-center gap-3 text-sm font-medium text-gray-600 flex-wrap">
              {TOOLS.map(t => (
                <Link key={t.href} href={t.href} className="hover:text-amber-500 transition-colors">
                  {t.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-gray-800 text-gray-300 py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <p className="font-semibold text-white">CalculadorasGratis</p>
                <p className="text-sm text-gray-400">Calculadoras online 100% gratuitas. Resultados instantáneos.</p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm">
                {TOOLS.map(t => (
                  <Link key={t.href} href={t.href} className="hover:text-white transition-colors">
                    {t.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-700 mt-6 pt-6 text-center text-sm text-gray-500">
              © {new Date().getFullYear()} CalculadorasGratis. Todos los derechos reservados.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
