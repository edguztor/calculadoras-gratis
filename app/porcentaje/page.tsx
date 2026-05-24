"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

type Mode = "pct-de" | "que-pct" | "aumento" | "descuento";

export default function PorcentajePage() {
  const [mode, setMode] = useState<Mode>("pct-de");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const calcular = () => {
    const x = parseFloat(a), y = parseFloat(b);
    if (isNaN(x) || isNaN(y)) return;
    if (mode === "pct-de") setResult(`${((x / 100) * y).toLocaleString("es-MX", { maximumFractionDigits: 2 })}`);
    else if (mode === "que-pct") setResult(`${((x / y) * 100).toFixed(2)}%`);
    else if (mode === "aumento") setResult(`${(y * (1 + x / 100)).toLocaleString("es-MX", { maximumFractionDigits: 2 })}`);
    else setResult(`${(y * (1 - x / 100)).toLocaleString("es-MX", { maximumFractionDigits: 2 })}`);
  };

  const MODES: { id: Mode; label: string; pA: string; pB: string; q: string }[] = [
    { id: "pct-de",    label: "% de un número",    pA: "Porcentaje (%)", pB: "Número",         q: "¿Cuánto es X% de Y?" },
    { id: "que-pct",   label: "¿Qué porcentaje?",  pA: "Número parcial", pB: "Número total",   q: "¿X es qué % de Y?" },
    { id: "aumento",   label: "Aumento %",          pA: "% de aumento",  pB: "Valor original", q: "Incrementar Y en X%" },
    { id: "descuento", label: "Descuento %",        pA: "% de descuento",pB: "Precio original",q: "Aplicar X% de descuento a Y" },
  ];

  const current = MODES.find(m => m.id === mode)!;

  return (
    <CalcShell emoji="💯" title="Calculadora de Porcentaje" desc="Calcula porcentajes, aumentos y descuentos fácilmente">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {MODES.map(m => (
            <button key={m.id} onClick={() => { setMode(m.id); setResult(null); }}
              className={`py-2 px-3 rounded-xl text-sm font-medium border-2 transition-colors ${mode === m.id ? "border-amber-500 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500"}`}>
              {m.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 bg-gray-50 rounded-lg p-2">{current.q}</p>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">{current.pA}</label>
          <input className="calc-input" type="number" value={a} onChange={e => setA(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">{current.pB}</label>
          <input className="calc-input" type="number" value={b} onChange={e => setB(e.target.value)} />
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular
        </button>
        {result && (
          <div className="result-box text-center mt-2">
            <p className="text-sm text-gray-600 mb-1">Resultado</p>
            <p className="text-4xl font-extrabold text-amber-700">{result}</p>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
