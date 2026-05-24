import AdBanner from "./AdBanner";

const AD_SLOT = "7687220224";

interface Props {
  emoji: string;
  title: string;
  desc: string;
  children: React.ReactNode;
}

export default function CalcShell({ emoji, title, desc, children }: Props) {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-4xl">{emoji}</span>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">{title}</h1>
            <p className="text-sm text-gray-500">{desc}</p>
          </div>
        </div>
      </div>

      <AdBanner slot={AD_SLOT} format="horizontal" className="mb-6 rounded-xl min-h-[90px] bg-gray-50" />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        {children}
      </div>

      <AdBanner slot={AD_SLOT} format="rectangle" className="mt-6 rounded-xl min-h-[250px] bg-gray-50" />

      <p className="text-center text-xs text-gray-400 mt-4">
        Los resultados son estimados. Consulta a un profesional para decisiones financieras importantes.
      </p>
    </main>
  );
}
