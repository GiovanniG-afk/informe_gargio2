import { Lock } from "lucide-react";

const datosComprometidos = [
  {
    tipo: "Datos de identidad de funcionarios",
    clasificacion: "Personales",
    descripcion: "Incluye nombres, cargos, números de documento y otros datos que permiten identificar a los funcionarios.",
  },
  {
    tipo: "Información médica o disciplinaria",
    clasificacion: "Sensibles",
    descripcion: "Incluye antecedentes de salud y acciones disciplinarias que requieren protección adicional bajo la Ley 19.628.",
  },
  {
    tipo: "Comunicaciones internas",
    clasificacion: "Personales",
    descripcion: "Contenidos de correo y mensajería interna que revelan datos personales y relaciones institucionales.",
  },
];

const derechos = [
  {
    derecho: "Acceso",
    descripcion: "Los afectados tienen derecho a saber qué datos personales se trataron y cómo fueron comprometidos.",
  },
  {
    derecho: "Rectificación",
    descripcion: "Los titulares pueden exigir corrección de datos inexactos expuestos en la brecha de seguridad.",
  },
  {
    derecho: "Cancelación",
    descripcion: "Los titulares pueden solicitar la eliminación de datos cuando ya no sean necesarios o se hayan tratado ilícitamente.",
  },
];

export default function Datos() {
  return (
    <section className="max-w-5xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-6">
        <Lock className="h-8 w-8 text-emerald-700" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Datos personales comprometidos</h2>
          <p className="text-sm text-slate-500">Análisis según Ley 19.628 en el hackeo al EMCO Chile 2023</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        {datosComprometidos.map((dato) => (
          <article key={dato.tipo} className="bg-white border border-slate-200 rounded-3xl shadow-lg p-5">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{dato.tipo}</h3>
            <p className="text-sm font-semibold text-slate-700 mb-1">Clasificación: {dato.clasificacion}</p>
            <p className="text-slate-600 leading-7">{dato.descripcion}</p>
          </article>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {derechos.map((item) => (
          <article key={item.derecho} className="bg-slate-50 border border-slate-200 rounded-3xl p-5">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Derecho {item.derecho}</h3>
            <p className="text-slate-600 leading-7">{item.descripcion} (Ley 19.628).</p>
          </article>
        ))}
      </div>
    </section>
  );
}
