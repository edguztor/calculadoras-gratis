"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

export default function EdadPage() {
  const [nacimiento, setNacimiento] = useState("1990-01-01");
  const [result, setResult] = useState<{ anos: number; meses: number; dias: number; totalDias: number; proximo: number } | null>(null);

  const calcular = () => {
    const hoy = new Date();
    const nac = new Date(nacimiento);
    if (isNaN(nac.getTime())) return;
    let anos = hoy.getFullYear() - nac.getFullYear();
    let meses = hoy.getMonth() - nac.getMonth();
    let dias = hoy.getDate() - nac.getDate();
    if (dias < 0) { meses--; dias += new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate(); }
    if (meses < 0) { anos--; meses += 12; }
    const totalDias = Math.floor((hoy.getTime() - nac.getTime()) / 86400000);
    const cumple = new Date(hoy.getFullYear(), nac.getMonth(), nac.getDate());
    if (cumple < hoy) cumple.setFullYear(hoy.getFullYear() + 1);
    const proximo = Math.ceil((cumple.getTime() - hoy.getTime()) / 86400000);
    setResult({ anos, meses, dias, totalDias, proximo });
  };

  return (
    <CalcShell emoji="🎂" title="Calculadora de Edad" desc="Calcula tu edad exacta en años, meses y días">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Fecha de nacimiento</label>
          <input className="calc-input" type="date" value={nacimiento} onChange={e => setNacimiento(e.target.value)} />
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular edad
        </button>
        {result && (
          <div className="result-box mt-2">
            <div className="text-center mb-4">
              <span className="text-5xl font-extrabold text-amber-700">{result.anos}</span>
              <span className="text-2xl font-bold text-amber-600 ml-2">años</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center mb-4">
              {[
                { v: result.anos, l: "Años" },
                { v: result.meses, l: "Meses" },
                { v: result.dias, l: "Días" },
              ].map(i => (
                <div key={i.l} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-2xl font-extrabold text-gray-800">{i.v}</div>
                  <div className="text-xs text-gray-500">{i.l}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-amber-300 pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total de días vividos</span>
                <span className="font-bold">{result.totalDias.toLocaleString("es-MX")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Próximo cumpleaños en</span>
                <span className="font-bold text-amber-600">{result.proximo === 0 ? "¡Hoy! 🎉" : `${result.proximo} días`}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
