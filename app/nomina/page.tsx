"use client";
import { useState } from "react";
import CalcShell from "../../components/CalcShell";

// Tabla ISR 2026 mensual (Art. 96 LISR)
const ISR_TABLA = [
  { li: 0.01,      ls: 746.04,      cf: 0,         tasa: 0.0192 },
  { li: 746.05,    ls: 6332.05,     cf: 14.32,     tasa: 0.0640 },
  { li: 6332.06,   ls: 11128.01,    cf: 371.83,    tasa: 0.1088 },
  { li: 11128.02,  ls: 12935.82,    cf: 893.63,    tasa: 0.1600 },
  { li: 12935.83,  ls: 15487.71,    cf: 1182.88,   tasa: 0.1792 },
  { li: 15487.72,  ls: 31236.49,    cf: 1640.18,   tasa: 0.2136 },
  { li: 31236.50,  ls: 49233.00,    cf: 5004.12,   tasa: 0.2352 },
  { li: 49233.01,  ls: 93993.90,    cf: 9236.89,   tasa: 0.3000 },
  { li: 93993.91,  ls: 125325.20,   cf: 22665.17,  tasa: 0.3200 },
  { li: 125325.21, ls: 375975.61,   cf: 32691.18,  tasa: 0.3400 },
  { li: 375975.62, ls: Infinity,    cf: 117912.32, tasa: 0.3500 },
];

// Subsidio al empleo 2026 mensual
const SUBSIDIO_TABLA = [
  { li: 0.01,    ls: 1768.96,  sub: 407.02 },
  { li: 1768.97, ls: 2653.38,  sub: 406.83 },
  { li: 2653.39, ls: 3472.84,  sub: 406.62 },
  { li: 3472.85, ls: 3537.87,  sub: 392.77 },
  { li: 3537.88, ls: 4446.15,  sub: 382.46 },
  { li: 4446.16, ls: 4717.18,  sub: 354.23 },
  { li: 4717.19, ls: 5335.42,  sub: 324.87 },
  { li: 5335.43, ls: 6224.67,  sub: 294.63 },
  { li: 6224.68, ls: 7113.90,  sub: 253.54 },
  { li: 7113.91, ls: 7382.33,  sub: 217.61 },
  { li: 7382.34, ls: Infinity, sub: 0      },
];

function calcISR(base: number) {
  const row = ISR_TABLA.find(r => base >= r.li && base <= r.ls) || ISR_TABLA[ISR_TABLA.length - 1];
  return row.cf + (base - row.li) * row.tasa;
}

function calcSubsidio(base: number) {
  const row = SUBSIDIO_TABLA.find(r => base >= r.li && base <= r.ls);
  return row ? row.sub : 0;
}

export default function NominaPage() {
  const [salario, setSalario] = useState("15000");
  const [periodo, setPeriodo] = useState<"mensual" | "quincenal" | "semanal">("mensual");
  const [result, setResult] = useState<Record<string, number> | null>(null);

  const calcular = () => {
    const factor = periodo === "mensual" ? 1 : periodo === "quincenal" ? 2 : 4.33;
    const brutoMensual = parseFloat(salario) * factor;

    // ISR
    const isrBruto = calcISR(brutoMensual);
    const subsidio = calcSubsidio(brutoMensual);
    const isrNeto = Math.max(0, isrBruto - subsidio);

    // IMSS obrero (aproximado 2026)
    const UMA_MENSUAL = 3257.10; // UMA 2026 mensual (108.57 * 30)
    const excedente3UMA = Math.max(0, brutoMensual - 3 * UMA_MENSUAL);
    const imssEM = excedente3UMA * 0.004;       // Enfermedad y maternidad
    const imssID = brutoMensual * 0.00625;      // Invalidez y vida
    const imssRCV = brutoMensual * 0.01125;     // Retiro, cesantía y vejez
    const imssTotal = imssEM + imssID + imssRCV;

    const totalDeducciones = isrNeto + imssTotal;
    const neto = brutoMensual - totalDeducciones;
    const netoPeriodo = neto / factor;

    setResult({
      brutoMensual,
      isrBruto,
      subsidioEmpleo: subsidio,
      isrNeto,
      imssTotal,
      totalDeducciones,
      neto,
      netoPeriodo,
    });
  };

  const fmt = (n: number) => n.toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 2 });
  const PERIODOS = [
    { v: "mensual" as const,    l: "Mensual" },
    { v: "quincenal" as const,  l: "Quincenal" },
    { v: "semanal" as const,    l: "Semanal" },
  ];

  return (
    <CalcShell emoji="💼" title="Calculadora de Nómina 2026" desc="ISR, IMSS y sueldo neto — tablas oficiales SAT 2026">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-2">Período de pago</label>
          <div className="flex gap-2">
            {PERIODOS.map(p => (
              <button key={p.v} onClick={() => { setPeriodo(p.v); setResult(null); }}
                className={`flex-1 py-2 rounded-xl font-medium border-2 text-sm transition-colors ${periodo === p.v ? "border-amber-500 bg-amber-50 text-amber-700" : "border-gray-200 text-gray-500"}`}>
                {p.l}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">
            Salario bruto {periodo} ($)
          </label>
          <input className="calc-input" type="number" value={salario}
            onChange={e => setSalario(e.target.value)} placeholder="15,000" />
        </div>
        <button onClick={calcular} className="btn-primary w-full py-3 rounded-xl font-bold text-lg">
          Calcular nómina
        </button>

        {result && (
          <div className="space-y-3">
            <div className="result-box">
              <div className="flex justify-between items-center mb-3">
                <span className="font-semibold text-gray-700">Sueldo neto {periodo}</span>
                <span className="text-2xl font-extrabold text-amber-700">{fmt(result.netoPeriodo)}</span>
              </div>
              <div className="text-xs text-gray-500 text-center">
                Equivale a {fmt(result.neto)} mensual neto
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-2 text-sm">
              <p className="font-semibold text-gray-700 mb-2">Desglose mensual</p>
              <div className="flex justify-between">
                <span className="text-gray-600">Salario bruto mensual</span>
                <span className="font-medium">{fmt(result.brutoMensual)}</span>
              </div>
              <div className="border-t pt-2 space-y-1">
                <p className="text-xs font-semibold text-red-600 uppercase">Deducciones</p>
                <div className="flex justify-between text-gray-600">
                  <span>ISR (retención)</span>
                  <span className="text-red-600">- {fmt(result.isrNeto)}</span>
                </div>
                {result.subsidioEmpleo > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Subsidio al empleo</span>
                    <span className="text-green-600">+ {fmt(result.subsidioEmpleo)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>IMSS obrero</span>
                  <span className="text-red-600">- {fmt(result.imssTotal)}</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-1">
                  <span>Total deducciones</span>
                  <span className="text-red-600">- {fmt(result.totalDeducciones)}</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-center text-gray-400">
              Basado en tablas SAT 2026. Cálculo estimado — consulta a tu contador para cifras exactas.
            </p>
          </div>
        )}
      </div>
    </CalcShell>
  );
}
