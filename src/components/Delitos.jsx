import { AlertTriangle } from "lucide-react";

const articulos = [
  {
    numero: "Art. 2",
    delito: "Acceso indebido a sistemas",
    mapeo: "El grupo Rhysida obtuvo acceso no autorizado a los sistemas del EMCO, lo que encaja directamente con este delito.",
  },
  {
    numero: "Art. 3",
    delito: "Interceptación de datos",
    mapeo: "La extracción y filtración de casi 400.000 archivos demuestra una interceptación de información en tránsito o en reposo.",
  },
  {
    numero: "Art. 4",
    delito: "Daño o alteración de datos",
    mapeo: "El uso de ransomware y la posible alteración o cifrado de archivos constituye un daño a la integridad de los datos.",
  },
];

export default function Delitos() {
  return (
    <section className="max-w-5xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-6">
        <AlertTriangle className="h-8 w-8 text-rose-600" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Delitos tipificados</h2>
          <p className="text-sm text-slate-500">Tipos de delitos del hackeo al EMCO según Ley 21.459</p>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {articulos.map((articulo) => (
          <article key={articulo.numero} className="bg-white border border-slate-200 rounded-3xl shadow-lg p-5">
            <span className="inline-flex items-center rounded-full bg-rose-100 text-rose-700 px-3 py-1 text-sm font-semibold mb-3">
              {articulo.numero}
            </span>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">{articulo.delito}</h3>
            <p className="text-slate-600 leading-7">{articulo.mapeo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
