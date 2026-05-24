"use client";
import { useState } from "react";
import Link from "next/link";
import AdBanner from "../components/AdBanner";

const AD_SLOT = "7687220224";

const TOOLS = [
  { href: "/prestamo",   emoji: "💰", label: "Calculadora de Préstamo",   desc: "Cuota mensual, total e intereses",         color: "amber",  bg: "bg-amber-50",  border: "border-amber-200" },
  { href: "/hipoteca",   emoji: "🏠", label: "Calculadora de Hipoteca",   desc: "Pago mensual de tu crédito hipotecario",  color: "orange", bg: "bg-orange-50", border: "border-orange-200" },
  { href: "/interes",    emoji: "📊", label: "Interés Compuesto",          desc: "Cómo crece tu dinero con el tiempo",      color: "green",  bg: "bg-green-50",  border: "border-green-200" },
  { href: "/imc",        emoji: "⚖️", label: "Calculadora de IMC",         desc: "Índice de Masa Corporal y categoría",     color: "blue",   bg: "bg-blue-50",   border: "border-blue-200" },
  { href: "/edad",       emoji: "🎂", label: "Calculadora de Edad",        desc: "Edad exacta en años, meses y días",       color: "pink",   bg: "bg-pink-50",   border: "border-pink-200" },
  { href: "/porcentaje", emoji: "💯", label: "Calculadora de Porcentaje",  desc: "Porcentajes, aumentos y descuentos",      color: "purple", bg: "bg-purple-50", border: "border-purple-200" },
  { href: "/iva",        emoji: "🧾", label: "Calculadora de IVA",         desc: "Agrega o quita el IVA al instante",       color: "red",    bg: "bg-red-50",    border: "border-red-200" },
  { href: "/converter",  emoji: "🔄", label: "Convertidor de Unidades",    desc: "Longitud, peso, temperatura y área",     color: "cyan",   bg: "bg-cyan-50",   border: "border-cyan-200" },
  { href: "/nomina",     emoji: "💼", label: "Nómina / ISR 2026",          desc: "Sueldo neto con tablas SAT oficiales",    color: "emerald",bg: "bg-emerald-50",border: "border-emerald-200" },
  { href: "/finiquito",  emoji: "📋", label: "Finiquito LFT 2026",         desc: "Renuncia o despido injustificado",        color: "rose",   bg: "bg-rose-50",   border: "border-rose-200" },
];

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      {/* Hero */}
      <section className="text-center mb-8">
        <div className="text-6xl mb-4">🧮</div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
          Calculadoras <span className="text-amber-500">Gratis</span> Online
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Préstamos, hipotecas, interés compuesto, IMC, IVA y más.
          Resultados al instante. Sin registro.
        </p>
      </section>

      {/* Ad top */}
      <AdBanner slot={AD_SLOT} format="horizontal" className="mb-8 rounded-xl min-h-[90px] bg-gray-100" />

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {TOOLS.map(t => (
          <Link key={t.href} href={t.href}
            className={`tool-card rounded-2xl border-2 ${t.border} ${t.bg} p-5 block hover:scale-[1.03] hover:shadow-lg transition-all`}>
            <span className="text-3xl block mb-2">{t.emoji}</span>
            <p className="font-semibold text-gray-800 text-sm leading-tight mb-1">{t.label}</p>
            <p className="text-gray-400 text-xs leading-snug">{t.desc}</p>
          </Link>
        ))}
      </div>

      {/* Ad mid */}
      <AdBanner slot={AD_SLOT} format="rectangle" className="mb-10 rounded-xl min-h-[250px] bg-gray-100" />

      {/* Features */}
      <section className="grid sm:grid-cols-3 gap-6 text-center mb-12">
        {[
          { emoji: "⚡", title: "Instantáneo", desc: "Resultados al momento sin esperar. Cálculos precisos al instante." },
          { emoji: "🆓", title: "100% Gratis", desc: "Sin registro, sin suscripción, sin límites. Siempre gratis." },
          { emoji: "📱", title: "En cualquier dispositivo", desc: "Funciona perfecto en celular, tablet y computadora." },
        ].map(f => (
          <div key={f.title} className="bg-white border border-gray-100 rounded-2xl p-6">
            <div className="text-4xl mb-3">{f.emoji}</div>
            <h3 className="font-bold text-gray-800 mb-1">{f.title}</h3>
            <p className="text-gray-500 text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* SEO text */}
      <section className="prose prose-gray max-w-none">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Calculadoras financieras online gratuitas</h2>
        <p className="text-gray-600">
          Nuestra colección de <strong>calculadoras gratis</strong> te permite resolver cualquier cálculo financiero o matemático en segundos.
          Calcula el <strong>pago mensual de un préstamo</strong>, simula tu <strong>hipoteca</strong>, descubre cómo crece tu dinero con el
          <strong> interés compuesto</strong>, o convierte unidades al instante.
        </p>
        <p className="text-gray-600 mt-3">
          También puedes calcular tu <strong>IMC</strong>, conocer tu <strong>edad exacta</strong>, calcular <strong>porcentajes y descuentos</strong>,
          y agregar o quitar el <strong>IVA del 16%</strong> en México con un solo clic. Todo gratis, sin registrarte.
        </p>
      </section>
    </main>
  );
}
