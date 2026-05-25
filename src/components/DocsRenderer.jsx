import React, { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function remarkTableDataLabels() {
  return (tree) => {
    function nodeToString(node) {
      if (typeof node === 'string') return node
      if (node.value) return String(node.value)
      if (!node.children) return ''
      return node.children.map(nodeToString).join('')
    }

    function visit(node) {
      if (!node || !node.type) return
      if (node.type === 'table') {
        const [headerRow, ...bodyRows] = node.children || []
        const labels = headerRow && headerRow.type === 'tableRow'
          ? (headerRow.children || []).map(nodeToString)
          : []

        bodyRows.forEach((row) => {
          if (row.type === 'tableRow' && Array.isArray(row.children)) {
            row.children.forEach((cell, index) => {
              if (!cell.data) cell.data = {}
              if (!cell.data.hProperties) cell.data.hProperties = {}
              cell.data.hProperties['data-label'] = labels[index] || ''
            })
          }
        })
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(visit)
      }
    }

    visit(tree)
  }
}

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
        const resp = await fetch(`/docs_gargio/${files[current]}`)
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
    <section id="documento-contenido" className="bg-white shadow-xl rounded-3xl border border-gargio-200 p-6 dark:border-gargio-500 dark:bg-slate-950 dark:text-slate-100 dark:shadow-slate-950/40">
      <h2 className="text-2xl font-semibold mb-4 text-slate-900 dark:text-slate-100">Documento: contenido</h2>

      {/* Removed internal document selector to use the main sidebar navigation instead */}

      <div className="markdown-body max-w-none text-slate-700 overflow-x-visible rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-gargio-500 dark:bg-slate-900/80 dark:text-slate-200" aria-live="polite">
        {loading ? <p>Cargando...</p> : <ReactMarkdown remarkPlugins={[remarkGfm, remarkTableDataLabels]}>{content}</ReactMarkdown>}
      </div>
    </section>
  )
}
