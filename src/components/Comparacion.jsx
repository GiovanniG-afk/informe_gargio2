import { Table } from "lucide-react";

const marcos = [
  {
    nombre: "Ley 21.459",
    alcance: "Regula delitos informáticos en Chile, con énfasis en acceso indebido y daños cibernéticos.",
    sanciones: "Sanciones penales y multas para los responsables de ciberataques en territorio chileno.",
    sujeto: "Sujetos responsables de delitos informáticos, incluidos atacantes y colaboradores.",
    aplicabilidad: "Directamente aplicable al ataque de Rhysida contra infraestructuras estatales chilenas.",
  },
  {
    nombre: "NIST Cybersecurity Framework",
    alcance: "Marco internacional de buenas prácticas para identificar, proteger, detectar y responder a incidentes.",
    sanciones: "No impone sanciones legales, pero orienta a buenas prácticas y cumplimiento de estándares.",
    sujeto: "Organizaciones y equipos de seguridad que gestionan riesgos cibernéticos.",
    aplicabilidad: "Útil como guía para mejorar la resiliencia y respuesta del EMCO ante incidentes.",
  },
  {
    nombre: "Directiva NIS2",
    alcance: "Regula la ciberseguridad de operadores de servicios esenciales en la Unión Europea.",
    sanciones: "Multas administrativas y medidas correctivas para incumplimiento en la UE.",
    sujeto: "Entidades críticas y proveedores esenciales dentro de la UE.",
    aplicabilidad: "No es directamente aplicable al caso chileno, pero sirve como referencia internacional de exigencia normativa.",
  },
];

export default function Comparacion() {
  return (
    <section className="max-w-6xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-6">
        <Table className="h-8 w-8 text-indigo-600" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Comparación de marcos regulatorios</h2>
          <p className="text-sm text-slate-500">Análisis comparativo de marcos aplicables al caso EMCO Chile 2023</p>
        </div>
      </div>
      <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-lg bg-white">
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-slate-50 text-slate-700">
            <tr>
              <th className="px-5 py-4 font-semibold">Marco</th>
              <th className="px-5 py-4 font-semibold">Alcance</th>
              <th className="px-5 py-4 font-semibold">Sanciones</th>
              <th className="px-5 py-4 font-semibold">Sujeto regulado</th>
              <th className="px-5 py-4 font-semibold">Aplicabilidad</th>
            </tr>
          </thead>
          <tbody>
            {marcos.map((item) => (
              <tr key={item.nombre} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-slate-900">{item.nombre}</td>
                <td className="px-5 py-4 text-slate-600">{item.alcance}</td>
                <td className="px-5 py-4 text-slate-600">{item.sanciones}</td>
                <td className="px-5 py-4 text-slate-600">{item.sujeto}</td>
                <td className="px-5 py-4 text-slate-600">{item.aplicabilidad}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
