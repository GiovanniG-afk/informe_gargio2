export default function FeatureImages() {
  const images = [
    {
      src: '/images/ejercito-chile.png',
      alt: 'Documentos militares y sello Ejército de Chile',
      title: 'Documentos del caso',
      description: 'Imágenes referenciales para el informe sobre el caso EMCO Chile 2023.',
    },
    {
      src: '/images/security-keyboard.png',
      alt: 'Seguridad informática y teclado',
      title: 'Seguridad digital',
      description: 'Ilustración de ciberseguridad y protección de datos en el análisis legal.',
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-4">
      <div className="grid gap-4 md:grid-cols-2">
        {images.map((image) => (
          <article
            key={image.src}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-gargio-500 dark:bg-slate-900"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="h-56 w-full bg-slate-100 object-cover sm:h-72"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{image.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{image.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
