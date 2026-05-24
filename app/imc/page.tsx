"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

export default function ImcPage() {
  const [peso, setPeso] = useState("70");
  const [altura, setAltura] = useState("170");
  const [result, setResult] = useState<{ imc: number; cat: string; color: string } | null>(null);

  const calcular = () => {
    const p = parseFloat(peso);
    const a = parseFloat(altura) / 100;
    if (!p || !a) return;
    const imc = p / (a * a);
    let cat = "", color = "";
    if (imc < 18.5) { cat = "Bajo peso"; color = "text-blue-600"; }
    else if (imc < 25) { cat = "Peso normal ✅"; color = "text-green-600"; }
    else if (imc < 30) { cat = "Sobrepeso"; color = "text-yellow-600"; }
    else if (imc < 35) { cat = "Obesidad grado I"; color = "text-orange-600"; }
    else { cat = "Obesidad grado II+"; color = "text-red-600"; }
    setResult({ imc, cat, color });
  };

  const cats = [
    { r: "< 18.5", l: "Bajo peso", c: "bg-blue-100 text-blue-700" },
    { r: "18.5 – 24.9", l: "Normal", c: "bg-green-100 text-green-700" },
    { r: "25 – 29.9", l: "Sobrepeso", c: "bg-yellow-100 text-yellow-700" },
    { r: "30 – 34.9", l: "Obesidad I", c: "bg-orange-100 text-orange-700" },
    { r: "≥ 35", l: "Obesidad II+", c: "bg-red-100 text-red-700" },
  ];

  return (
    <CalcShell emoji="⚖️" title="Calculadora de IMC" desc="Índice de Masa Corporal — conoce tu estado de peso">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Peso (kg)</label>
          <input className="calc-input" type="number" value={peso} onChange={e => setPeso(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Altura (cm)</label>
          <input className="calc-input" type="number" value={altura} onChange={e => setAltura(e.target.value)} />
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular IMC
        </button>
        {result && (
          <div className="result-box text-center mt-2">
            <p className="text-5xl font-extrabold text-amber-700 mb-1">{result.imc.toFixed(1)}</p>
            <p className={`text-xl font-bold mb-3 ${result.color}`}>{result.cat}</p>
            <div className="grid grid-cols-5 gap-1 mt-3">
              {cats.map(c => (
                <div key={c.l} className={`rounded-lg p-2 text-center text-xs ${c.c}`}>
                  <div className="font-bold">{c.r}</div>
                  <div>{c.l}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
