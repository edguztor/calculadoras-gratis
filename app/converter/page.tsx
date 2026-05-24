"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

type Cat = "longitud" | "peso" | "temperatura" | "area";

const UNITS: Record<Cat, { id: string; label: string; toBase: (v: number) => number; fromBase: (v: number) => number }[]> = {
  longitud: [
    { id: "km",    label: "Kilómetros",  toBase: v => v * 1000,    fromBase: v => v / 1000 },
    { id: "m",     label: "Metros",      toBase: v => v,            fromBase: v => v },
    { id: "cm",    label: "Centímetros", toBase: v => v / 100,     fromBase: v => v * 100 },
    { id: "mi",    label: "Millas",      toBase: v => v * 1609.34, fromBase: v => v / 1609.34 },
    { id: "ft",    label: "Pies",        toBase: v => v * 0.3048,  fromBase: v => v / 0.3048 },
    { id: "in",    label: "Pulgadas",    toBase: v => v * 0.0254,  fromBase: v => v / 0.0254 },
  ],
  peso: [
    { id: "kg",  label: "Kilogramos", toBase: v => v,         fromBase: v => v },
    { id: "g",   label: "Gramos",     toBase: v => v / 1000,  fromBase: v => v * 1000 },
    { id: "lb",  label: "Libras",     toBase: v => v * 0.4536, fromBase: v => v / 0.4536 },
    { id: "oz",  label: "Onzas",      toBase: v => v * 0.02835, fromBase: v => v / 0.02835 },
    { id: "ton", label: "Toneladas",  toBase: v => v * 1000,  fromBase: v => v / 1000 },
  ],
  temperatura: [
    { id: "c", label: "Celsius",    toBase: v => v,              fromBase: v => v },
    { id: "f", label: "Fahrenheit", toBase: v => (v - 32) * 5/9, fromBase: v => v * 9/5 + 32 },
    { id: "k", label: "Kelvin",     toBase: v => v - 273.15,     fromBase: v => v + 273.15 },
  ],
  area: [
    { id: "m2",  label: "m²",         toBase: v => v,           fromBase: v => v },
    { id: "km2", label: "km²",        toBase: v => v * 1e6,     fromBase: v => v / 1e6 },
    { id: "ha",  label: "Hectáreas",  toBase: v => v * 10000,   fromBase: v => v / 10000 },
    { id: "ft2", label: "Pies²",      toBase: v => v * 0.0929,  fromBase: v => v / 0.0929 },
    { id: "ac",  label: "Acres",      toBase: v => v * 4046.86, fromBase: v => v / 4046.86 },
  ],
};

const CATS: { id: Cat; label: string; emoji: string }[] = [
  { id: "longitud",     label: "Longitud",     emoji: "📏" },
  { id: "peso",         label: "Peso",         emoji: "⚖️" },
  { id: "temperatura",  label: "Temperatura",  emoji: "🌡️" },
  { id: "area",         label: "Área",         emoji: "📐" },
];

export default function ConverterPage() {
  const [cat, setCat] = useState<Cat>("longitud");
  const [valor, setValor] = useState("1");
  const [desde, setDesde] = useState("km");
  const [results, setResults] = useState<{ label: string; value: string }[] | null>(null);

  const convertir = () => {
    const v = parseFloat(valor);
    if (isNaN(v)) return;
    const units = UNITS[cat];
    const origen = units.find(u => u.id === desde)!;
    const base = origen.toBase(v);
    setResults(units.filter(u => u.id !== desde).map(u => ({
      label: u.label,
      value: u.fromBase(base).toLocaleString("es-MX", { maximumFractionDigits: 6 }),
    })));
  };

  const units = UNITS[cat];

  return (
    <CalcShell emoji="🔄" title="Convertidor de Unidades" desc="Convierte longitud, peso, temperatura y área al instante">
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {CATS.map(c => (
            <button key={c.id} onClick={() => { setCat(c.id); setDesde(UNITS[c.id][0].id); setResults(null); }}
              className={`py-2 rounded-xl text-sm font-medium border-2 transition-colors flex flex-col items-center gap-0.5 ${cat === c.id ? "border-amber-500 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500"}`}>
              <span>{c.emoji}</span>
              <span>{c.label}</span>
            </button>
          ))}
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Valor</label>
          <input className="calc-input" type="number" value={valor} onChange={e => setValor(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Unidad de origen</label>
          <select className="calc-input" value={desde} onChange={e => setDesde(e.target.value)}>
            {units.map(u => <option key={u.id} value={u.id}>{u.label}</option>)}
          </select>
        </div>
        <button onClick={convertir} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Convertir
        </button>
        {results && (
          <div className="result-box space-y-2 mt-2">
            {results.map(r => (
              <div key={r.label} className="flex justify-between items-center py-1 border-b border-amber-200 last:border-0">
                <span className="text-gray-600 text-sm">{r.label}</span>
                <span className="font-bold text-amber-800">{r.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </CalcShell>
  );
}
