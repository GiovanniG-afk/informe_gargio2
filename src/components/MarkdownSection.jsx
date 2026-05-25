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

export default function MarkdownSection({ title, subtitle, file, Icon }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      setError('')
      try {
        const resp = await fetch(`/docs_gargio/${file}`)
        if (!resp.ok) throw new Error(`Error ${resp.status}`)
        const text = await resp.text()
        if (active) setContent(text)
      } catch (err) {
        if (active) setError('No se pudo cargar el contenido')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [file])

  const sectionId = file.replace(/\.md$/, '')

  return (
    <section id={sectionId} aria-labelledby={`${sectionId}-title`} className="max-w-4xl mx-auto p-4">
      <div className="bg-white shadow-xl rounded-3xl border border-slate-200 p-6 dark:border-gargio-500 dark:bg-slate-950 dark:shadow-slate-950/40">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-5">
          <div className="flex items-center gap-3">
            {Icon && <Icon className="h-8 w-8 text-sky-600" aria-hidden="true" />}
            <div>
              <h2 id={`${sectionId}-title`} className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {title}
              </h2>
              {subtitle && <p className="text-sm text-slate-500 dark:text-slate-300">{subtitle}</p>}
            </div>
          </div>
        </div>

        <div className="markdown-body max-w-none text-slate-700 overflow-x-visible rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-gargio-500 dark:bg-slate-900/80 dark:text-slate-200" aria-live="polite">
          {loading && <p>Cargando...</p>}
          {error && <p className="text-red-600">{error}</p>}
          {!loading && !error && (
            <ReactMarkdown
              remarkPlugins={[remarkGfm, remarkTableDataLabels]}
              components={{
                a: ({ node, ...props }) => (
                  <a
                    {...props}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-600 hover:underline dark:text-sky-300"
                  />
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          )}
        </div>
      </div>
    </section>
  )
}
