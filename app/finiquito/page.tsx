"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

const SM_2026 = 278.80; // Salario mínimo diario México 2026

export default function FiniquitoPage() {
  const [salarioDiario, setSalarioDiario] = useState("");
  const [diasTrabajados, setDiasTrabajados] = useState("");
  const [tipo, setTipo] = useState<"renuncia" | "despido">("renuncia");
  const [anos, setAnos] = useState("");
  const [result, setResult] = useState<Record<string, number> | null>(null);

  const calcular = () => {
    const sd = parseFloat(salarioDiario);
    const dt = parseInt(diasTrabajados);
    const an = parseFloat(anos) || 0;
    if (!sd || !dt) return;

    // Partes proporcionales que siempre aplican
    const diasVacaciones = an >= 1 ? Math.min(6 + (an - 1) * 2, 32) : (dt / 365) * 6;
    const vacaciones = sd * diasVacaciones * (dt / 365 < 1 ? dt / 365 : 1);
    const primaVacacional = vacaciones * 0.25;

    const diasAguinaldo = 15; // mínimo legal
    const aguinaldo = (sd * diasAguinaldo) * (dt / 365);

    const partesProporcionales = vacaciones + primaVacacional + aguinaldo;

    let indemnizacion = 0;
    let primAntig = 0;
    let tresMeses = 0;
    let veinteDias = 0;

    if (tipo === "despido") {
      // 3 meses de salario
      tresMeses = sd * 90;
      // 20 días por año trabajado
      veinteDias = sd * 20 * an;
      // Prima de antigüedad (12 días por año, tope 2 SM)
      const sdPrima = Math.min(sd, SM_2026 * 2);
      primAntig = sdPrima * 12 * an;
      indemnizacion = tresMeses + veinteDias + primAntig;
    } else {
      // Renuncia: solo prima de antigüedad si tiene más de 15 años
      if (an >= 15) {
        const sdPrima = Math.min(sd, SM_2026 * 2);
        primAntig = sdPrima * 12 * an;
      }
    }

    const total = partesProporcionales + indemnizacion + primAntig;
    setResult({ vacaciones, primaVacacional, aguinaldo, partesProporcionales, tresMeses, veinteDias, primAntig, total });
  };

  const fmt = (n: number) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 2 });

  return (
    <CalcShell emoji="📋" title="Calculadora de Finiquito 2026" desc="Renuncia o despido injustificado — Ley Federal del Trabajo">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {([["renuncia", "🚪 Renuncia"], ["despido", "⚠️ Despido injustificado"]] as const).map(([v, l]) => (
            <button key={v} onClick={() => { setTipo(v); setResult(null); }}
              className={`py-2 px-3 rounded-xl font-medium border-2 text-sm transition-colors ${tipo === v ? "border-amber-500 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500"}`}>
              {l}
            </button>
          ))}
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Salario diario ($)</label>
          <input className="calc-input" type="number" value={salarioDiario}
            onChange={e => setSalarioDiario(e.target.value)} placeholder="Ej: 500" />
          <p className="text-xs text-gray-400 mt-1">Salario mínimo 2026: ${SM_2026}/día</p>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Días trabajados en el último período</label>
          <input className="calc-input" type="number" value={diasTrabajados}
            onChange={e => setDiasTrabajados(e.target.value)} placeholder="Ej: 180" />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Años de antigüedad</label>
          <input className="calc-input" type="number" value={anos}
            onChange={e => setAnos(e.target.value)} placeholder="Ej: 3" />
        </div>

        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular finiquito
        </button>

        {result && (
          <div className="space-y-3">
            <div className="result-box text-center">
              <p className="text-sm text-gray-600 mb-1">Total estimado del finiquito</p>
              <p className="text-4xl font-extrabold text-amber-700">{fmt(result.total)}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm space-y-2">
              <p className="font-semibold text-gray-700 mb-2">Desglose</p>
              <div className="space-y-1">
                <p className="text-xs uppercase font-semibold text-gray-500">Partes proporcionales</p>
                <div className="flex justify-between"><span className="text-gray-600">Vacaciones proporcionales</span><span>{fmt(result.vacaciones)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Prima vacacional (25%)</span><span>{fmt(result.primaVacacional)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Aguinaldo proporcional</span><span>{fmt(result.aguinaldo)}</span></div>
              </div>
              {tipo === "despido" && (
                <div className="space-y-1 border-t pt-2">
                  <p className="text-xs uppercase font-semibold text-red-500">Indemnización por despido</p>
                  <div className="flex justify-between"><span className="text-gray-600">3 meses de salario</span><span>{fmt(result.tresMeses)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">20 días × año trabajado</span><span>{fmt(result.veinteDias)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-600">Prima de antigüedad</span><span>{fmt(result.primAntig)}</span></div>
                </div>
              )}
              {tipo === "renuncia" && result.primAntig > 0 && (
                <div className="space-y-1 border-t pt-2">
                  <div className="flex justify-between"><span className="text-gray-600">Prima de antigüedad (+15 años)</span><span>{fmt(result.primAntig)}</span></div>
                </div>
              )}
              <div className="flex justify-between font-bold border-t pt-2 text-base">
                <span>Total</span><span className="text-amber-700">{fmt(result.total)}</span>
              </div>
            </div>
            <p className="text-xs text-center text-gray-400">
              Basado en LFT 2026. Es un estimado — consulta a un abogado laboral para tu caso específico.
            </p>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
