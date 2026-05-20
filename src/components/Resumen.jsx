import { FileText } from "lucide-react";

export default function Resumen() {
  return (
    <section className="max-w-4xl mx-auto p-4">
      <div className="bg-white shadow-xl rounded-3xl border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-5">
          <FileText className="h-8 w-8 text-sky-600" />
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Resumen ejecutivo</h2>
            <p className="text-sm text-slate-500">Caso EMCO Chile 2023</p>
          </div>
        </div>
        <p className="text-slate-700 leading-7">
          En 2023, el grupo de ransomware Rhysida hackeó el Estado Mayor Conjunto de Chile (EMCO) y filtró cerca de 400.000 archivos militares confidenciales. El incidente incluyó datos personales de funcionarios, documentos de inteligencia y material operativo sensible. La brecha expuso la capacidad de los atacantes para acceder indebidamente a sistemas militares y comprometer la seguridad nacional.
        </p>
      </div>
    </section>
  );
}
