"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

export default function HipotecaPage() {
  const [precio, setPrecio] = useState("1500000");
  const [enganche, setEnganche] = useState("20");
  const [tasa, setTasa] = useState("10");
  const [anos, setAnos] = useState("20");
  const [result, setResult] = useState<{ cuota: number; credito: number; total: number; intereses: number } | null>(null);

  const calcular = () => {
    const P = parseFloat(precio) * (1 - parseFloat(enganche) / 100);
    const r = parseFloat(tasa) / 100 / 12;
    const n = parseInt(anos) * 12;
    if (!P || !r || !n) return;
    const cuota = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = cuota * n;
    setResult({ cuota, credito: P, total, intereses: total - P });
  };

  const fmt = (n: number) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

  return (
    <CalcShell emoji="🏠" title="Calculadora de Hipoteca" desc="Estima tu pago mensual y el costo total de tu crédito hipotecario">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Precio de la propiedad ($)</label>
          <input className="calc-input" type="number" value={precio} onChange={e => setPrecio(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Enganche ({enganche}%)</label>
          <input type="range" min={5} max={50} value={enganche} onChange={e => setEnganche(e.target.value)}
            className="w-full accent-amber-500" />
          <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5%</span><span>50%</span></div>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Tasa de interés anual (%)</label>
          <input className="calc-input" type="number" value={tasa} onChange={e => setTasa(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Plazo ({anos} años)</label>
          <input type="range" min={5} max={30} value={anos} onChange={e => setAnos(e.target.value)}
            className="w-full accent-amber-500" />
          <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5 años</span><span>30 años</span></div>
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular hipoteca
        </button>
        {result && (
          <div className="result-box space-y-3 mt-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">Pago mensual</span>
              <span className="text-2xl font-extrabold text-amber-700">{fmt(result.cuota)}</span>
            </div>
            <div className="border-t border-amber-300 pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Crédito solicitado</span>
                <span className="font-bold">{fmt(result.credito)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total pagado</span>
                <span className="font-bold">{fmt(result.total)}</span>
              </div>
              <div className="flex justify-between">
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
