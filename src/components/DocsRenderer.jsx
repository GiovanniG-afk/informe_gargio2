import React, { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function DocsRenderer() {
  const files = [
    '01_resumen_gargio.md',
    '02_marco_gargio.md',
    '03_delitos_gargio.md',
    '04_comparacion_gargio.md',
    '05_responsabilidades_gargio.md',
    '06_datos_gargio.md',
    '07_conclusiones_gargio.md',
    '08_prompts_gargio.md'
  ]

  const [content, setContent] = useState('')
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const resp = await fetch(`/docs/informe_gargio/${files[current]}`)
        if (!resp.ok) throw new Error('No se pudo cargar')
        const text = await resp.text()
        setContent(text)
      } catch (e) {
        setContent('# Error\nNo se pudo cargar el archivo')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [current])

  return (
    <section className="bg-white shadow rounded p-6">
      <h2 className="text-2xl font-semibold mb-4">Documento: contenido Markdown</h2>

      <div className="mb-4 flex gap-2 flex-wrap">
        {files.map((f, i) => (
          <button
            key={f}
            onClick={() => setCurrent(i)}
            className={`px-3 py-1 rounded border ${i === current ? 'bg-sky-600 text-white' : 'bg-slate-50'}`}
          >
            {f.replace(/\d+_|_gargio|\.md/g, '').replace(/_/g, ' ').trim() || f}
          </button>
        ))}
      </div>

      <div className="prose max-w-none">
        {loading ? <p>Cargando...</p> : <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>}
      </div>
    </section>
  )
}
