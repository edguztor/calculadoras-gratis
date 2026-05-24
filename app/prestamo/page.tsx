"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

export default function PrestamoPage() {
  const [monto, setMonto] = useState("100000");
  const [tasa, setTasa] = useState("12");
  const [meses, setMeses] = useState("24");
  const [result, setResult] = useState<{ cuota: number; total: number; intereses: number } | null>(null);

  const calcular = () => {
    const P = parseFloat(monto);
    const r = parseFloat(tasa) / 100 / 12;
    const n = parseInt(meses);
    if (!P || !r || !n) return;
    const cuota = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = cuota * n;
    setResult({ cuota, total, intereses: total - P });
  };

  const fmt = (n: number) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 2 });

  return (
    <CalcShell emoji="💰" title="Calculadora de Préstamo" desc="Calcula tu cuota mensual, total a pagar e intereses">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Monto del préstamo ($)</label>
          <input className="calc-input" type="number" value={monto} onChange={e => setMonto(e.target.value)} placeholder="100,000" />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Tasa de interés anual (%)</label>
          <input className="calc-input" type="number" value={tasa} onChange={e => setTasa(e.target.value)} placeholder="12" />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Plazo (meses)</label>
          <input className="calc-input" type="number" value={meses} onChange={e => setMeses(e.target.value)} placeholder="24" />
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular préstamo
        </button>
        {result && (
          <div className="result-box space-y-3 mt-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">Cuota mensual</span>
              <span className="text-2xl font-extrabold text-amber-700">{fmt(result.cuota)}</span>
            </div>
            <div className="border-t border-amber-300 pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total a pagar</span>
                <span className="font-bold text-gray-800">{fmt(result.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total en intereses</span>
                <span className="font-bold text-red-600">{fmt(result.intereses)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
