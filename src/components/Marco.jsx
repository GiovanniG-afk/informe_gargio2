import { Scale } from "lucide-react";

const leyes = [
  {
    nombre: "Ley 21.459 (delitos informáticos Chile)",
    descripcion: "Aplica porque tipifica el acceso indebido y la interceptación de datos que ocurrieron durante el hackeo al EMCO.",
  },
  {
    nombre: "Ley 19.628 (protección datos personales Chile)",
    descripcion: "Aplica por el tratamiento y la filtración de datos personales y sensibles de funcionarios en los archivos comprometidos.",
  },
  {
    nombre: "Ley 19.974 (sistema de inteligencia del Estado)",
    descripcion: "Aplica por la protección de información e inteligencia estatal frente al acceso no autorizado y la vulneración del EMCO.",
  },
  {
    nombre: "NIST Cybersecurity Framework (internacional)",
    descripcion: "Aplica como referencia internacional para la identificación, protección y respuesta frente a incidentes cibernéticos como este.",
  },
];

export default function Marco() {
  return (
    <section className="max-w-5xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-6">
        <Scale className="h-8 w-8 text-emerald-600" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Marco normativo</h2>
          <p className="text-sm text-slate-500">Leyes y estándares aplicables al hackeo del EMCO Chile 2023</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {leyes.map((ley) => (
          <article key={ley.nombre} className="bg-white border border-slate-200 rounded-3xl shadow-lg p-5">
            <h3 className="font-semibold text-slate-900 mb-2">{ley.nombre}</h3>
            <p className="text-slate-600 leading-7">{ley.descripcion}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
