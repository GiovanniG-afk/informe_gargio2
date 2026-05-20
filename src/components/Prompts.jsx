import { Bot } from "lucide-react";

const bitacora = [
  {
    seccion: "Resumen",
    prompt: "Genera un resumen ejecutivo del hackeo al EMCO Chile 2023 con datos clave.",
    herramienta: "IA asistente",
    aceptado: "Estructura clara del incidente y contexto militar.",
    corregido: "Se ajustó el foco a la filtración de datos personales y el alcance de los archivos comprometidos.",
  },
  {
    seccion: "Marco normativo",
    prompt: "Lista las leyes y normas aplicables al caso EMCO Chile 2023.",
    herramienta: "IA asistente",
    aceptado: "Leyes chilenas relevantes y marco internacional.",
    corregido: "Se incluyó Ley 19.974 y se dejó NIST como referencia internacional.",
  },
  {
    seccion: "Datos personales",
    prompt: "Describe los tipos de datos comprometidos y los derechos ARCO afectados.",
    herramienta: "IA asistente",
    aceptado: "Clasificación entre datos personales y sensibles.",
    corregido: "Se enfatizó el daño a derechos de acceso, rectificación y cancelación.",
  },
];

export default function Prompts() {
  return (
    <section className="max-w-5xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-6">
        <Bot className="h-8 w-8 text-cyan-600" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Bitácora de uso de IA</h2>
          <p className="text-sm text-slate-500">Registro de prompts, herramientas y ajustes en el análisis del caso</p>
        </div>
      </div>
      <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-lg bg-white">
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-5 py-4 font-semibold">Sección</th>
              <th className="px-5 py-4 font-semibold">Prompt utilizado</th>
              <th className="px-5 py-4 font-semibold">Herramienta</th>
              <th className="px-5 py-4 font-semibold">Qué se aceptó</th>
              <th className="px-5 py-4 font-semibold">Qué se corrigió</th>
            </tr>
          </thead>
          <tbody>
            {bitacora.map((entrada) => (
              <tr key={entrada.seccion} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-slate-900">{entrada.seccion}</td>
                <td className="px-5 py-4 text-slate-600">{entrada.prompt}</td>
                <td className="px-5 py-4 text-slate-600">{entrada.herramienta}</td>
                <td className="px-5 py-4 text-slate-600">{entrada.aceptado}</td>
                <td className="px-5 py-4 text-slate-600">{entrada.corregido}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 bg-slate-50 border border-slate-200 rounded-3xl p-6 text-slate-700 leading-7">
        <p>
          El uso de IA como agente estructurado permite construir análisis coherentes y mantener un registro de prompts y ajustes. En comparación con un chatbot más conversacional, ofrece mayor trazabilidad y control sobre el contenido generado.
        </p>
      </div>
    </section>
  );
}
