import { CheckCircle } from "lucide-react";

const recomendaciones = [
  {
    titulo: "Cifrado de datos sensibles",
    texto: "Implementar cifrado en reposo y en tránsito para proteger archivos militares y datos personales.",
  },
  {
    titulo: "Autenticación multifactor",
    texto: "Usar MFA para que el acceso a sistemas críticos sea más difícil incluso si se obtienen credenciales.",
  },
  {
    titulo: "Auditorías periódicas",
    texto: "Realizar revisiones constantes de seguridad, configuraciones y accesos en las plataformas del EMCO.",
  },
  {
    titulo: "Plan de respuesta a incidentes",
    texto: "Definir un plan claro para detectar, contener y comunicar eventos cibernéticos en tiempo real.",
  },
];

export default function Conclusiones() {
  return (
    <section className="max-w-5xl mx-auto p-4">
      <div className="flex items-center gap-3 mb-6">
        <CheckCircle className="h-8 w-8 text-emerald-600" />
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Conclusiones y recomendaciones</h2>
          <p className="text-sm text-slate-500">Reflexión final sobre el hackeo al EMCO Chile 2023</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 mb-6">
        {recomendaciones.map((item) => (
          <article key={item.titulo} className="bg-white border border-slate-200 rounded-3xl shadow-lg p-5">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="h-6 w-6 text-emerald-600" />
              <h3 className="text-lg font-semibold text-slate-900">{item.titulo}</h3>
            </div>
            <p className="text-slate-600 leading-7">{item.texto}</p>
          </article>
        ))}
      </div>
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 text-slate-700 leading-7">
        <p>
          El hackeo al EMCO revela la necesidad de fortalecer la ciberseguridad en entidades estatales. La protección de datos sensibles, controles de acceso robustos, auditorías continuas y un plan de respuesta bien probado son indispensables para reducir el impacto de futuros incidentes.
        </p>
      </div>
    </section>
  );
}
