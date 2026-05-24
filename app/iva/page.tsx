"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

export default function IvaPage() {
  const [monto, setMonto] = useState("");
  const [tasa, setTasa] = useState("16");
  const [mode, setMode] = useState<"agregar" | "quitar">("agregar");
  const [result, setResult] = useState<{ base: number; iva: number; total: number } | null>(null);

  const calcular = () => {
    const m = parseFloat(monto);
    const t = parseFloat(tasa) / 100;
    if (!m || !t) return;
    if (mode === "agregar") {
      setResult({ base: m, iva: m * t, total: m * (1 + t) });
    } else {
      const base = m / (1 + t);
      setResult({ base, iva: m - base, total: m });
    }
  };

  const fmt = (n: number) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 2 });

  return (
    <CalcShell emoji="🧾" title="Calculadora de IVA" desc="Agrega o quita el IVA a cualquier precio — México 16%">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {(["agregar", "quitar"] as const).map(m => (
            <button key={m} onClick={() => { setMode(m); setResult(null); }}
              className={`py-2 rounded-xl font-semibold border-2 transition-colors ${mode === m ? "border-amber-500 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500"}`}>
              {m === "agregar" ? "➕ Agregar IVA" : "➖ Quitar IVA"}
            </button>
          ))}
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">
            {mode === "agregar" ? "Precio sin IVA ($)" : "Precio con IVA ($)"}
          </label>
          <input className="calc-input" type="number" value={monto} onChange={e => setMonto(e.target.value)} placeholder="0.00" />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Tasa de IVA (%)</label>
          <div className="flex gap-2">
            {["8", "16"].map(t => (
              <button key={t} onClick={() => setTasa(t)}
                className={`flex-1 py-2 rounded-xl font-semibold border-2 transition-colors ${tasa === t ? "border-amber-500 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500"}`}>
                {t}% {t === "16" ? "(México)" : "(Frontera)"}
              </button>
            ))}
          </div>
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular IVA
        </button>
        {result && (
          <div className="result-box space-y-3 mt-2">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Precio base (sin IVA)</span>
                <span className="font-bold">{fmt(result.base)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">IVA ({tasa}%)</span>
                <span className="font-bold text-amber-600">{fmt(result.iva)}</span>
              </div>
              <div className="flex justify-between border-t border-amber-300 pt-2">
                <span className="font-semibold text-gray-700">Total con IVA</span>
                <span className="text-2xl font-extrabold text-amber-700">{fmt(result.total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
