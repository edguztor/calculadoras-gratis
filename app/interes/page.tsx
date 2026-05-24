"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

export default function InteresPage() {
  const [capital, setCapital] = useState("10000");
  const [tasa, setTasa] = useState("8");
  const [anos, setAnos] = useState("10");
  const [frecuencia, setFrecuencia] = useState("12");
  const [result, setResult] = useState<{ futuro: number; ganancia: number } | null>(null);

  const calcular = () => {
    const P = parseFloat(capital);
    const r = parseFloat(tasa) / 100;
    const n = parseInt(frecuencia);
    const t = parseInt(anos);
    if (!P || !r || !n || !t) return;
    const futuro = P * Math.pow(1 + r / n, n * t);
    setResult({ futuro, ganancia: futuro - P });
  };

  const fmt = (n: number) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 2 });
  const FREC = [{ v: "1", l: "Anual" }, { v: "4", l: "Trimestral" }, { v: "12", l: "Mensual" }, { v: "365", l: "Diario" }];

  return (
    <CalcShell emoji="📊" title="Calculadora de Interés Compuesto" desc="Descubre cómo crece tu dinero con el tiempo">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Capital inicial ($)</label>
          <input className="calc-input" type="number" value={capital} onChange={e => setCapital(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Tasa de interés anual (%)</label>
          <input className="calc-input" type="number" value={tasa} onChange={e => setTasa(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Período ({anos} años)</label>
          <input type="range" min={1} max={40} value={anos} onChange={e => setAnos(e.target.value)} className="w-full accent-amber-500" />
          <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1 año</span><span>40 años</span></div>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Capitalización</label>
          <div className="flex gap-2 flex-wrap">
            {FREC.map(f => (
              <button key={f.v} onClick={() => setFrecuencia(f.v)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-colors ${frecuencia === f.v ? "border-amber-500 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500"}`}>
                {f.l}
              </button>
            ))}
          </div>
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular crecimiento
        </button>
        {result && (
          <div className="result-box space-y-3 mt-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">Valor futuro</span>
              <span className="text-2xl font-extrabold text-amber-700">{fmt(result.futuro)}</span>
            </div>
            <div className="border-t border-amber-300 pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Capital inicial</span>
                <span className="font-bold">{fmt(parseFloat(capital))}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ganancia total</span>
                <span className="font-bold text-green-600">{fmt(result.ganancia)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rentabilidad</span>
                <span className="font-bold text-green-600">+{((result.ganancia / parseFloat(capital)) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
