import { Users } from "lucide-react";

const responsabilidades = [
  {
    actor: "Grupo Rhysida",
    tipo: "Responsabilidad penal",
    norma: "Ley 21.459: responsabilidad penal por acceso indebido, interceptación y daño a sistemas informáticos.",
  },
  {
    actor: "Estado Mayor Conjunto",
    tipo: "Responsabilidad administrativa",
    norma: "Responsabilidad por la gestión de seguridad y protección de información estatal según normas internas y el marco de inteligencia.",
  },
  {
    actor: "Funcionarios a cargo de seguridad informática",
    tipo: "Responsabilidad civil",
    norma: "Responsabilidad civil por omisiones en medidas de diligencia y protección de datos según Ley 19.628 y normas de la administración pública.",
  },
];

export default function Responsabilidades() {
  return (
    <section className="max-w-5xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-6">
        <Users className="h-8 w-8 text-violet-600" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Responsabilidades legales</h2>
          <p className="text-sm text-slate-500">Actores involucrados y su responsabilidad tras el hackeo al EMCO</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {responsabilidades.map((item) => (
          <article key={item.actor} className="bg-white border border-slate-200 rounded-3xl shadow-lg p-5">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.actor}</h3>
            <p className="text-slate-600 mb-3">
              <span className="font-semibold">Tipo:</span> {item.tipo}
            </p>
            <p className="text-slate-600 leading-7">{item.norma}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
