import React, { useEffect, useRef, useState } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import Resumen from './components/Resumen'
import Marco from './components/Marco'
import Delitos from './components/Delitos'
import Comparacion from './components/Comparacion'
import Responsabilidades from './components/Responsabilidades'
import Datos from './components/Datos'
import Conclusiones from './components/Conclusiones'
import Prompts from './components/Prompts'
import DocsRenderer from './components/DocsRenderer'
import FeatureImages from './components/FeatureImages'

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const mobileMenuRef = useRef(null)
  const [activeSection, setActiveSection] = useState(null)

  const sections = [
    { id: 'documento', label: 'Documento', href: '#documento-contenido', summary: 'Índice y contenido completo del informe.' },
    { id: 'resumen', label: 'Resumen', href: '#01_resumen_gargio', summary: 'Resumen ejecutivo con los puntos más importantes.' },
    { id: 'marco', label: 'Marco', href: '#02_marco_gargio', summary: 'Contexto legal y marco normativo aplicado.' },
    { id: 'delitos', label: 'Delitos', href: '#03_delitos_gargio', summary: 'Descripción de los delitos presuntamente involucrados.' },
    { id: 'comparacion', label: 'Comparación', href: '#04_comparacion_gargio', summary: 'Comparativa de eventos y fuentes relevantes.' },
    { id: 'responsabilidades', label: 'Responsabilidades', href: '#05_responsabilidades_gargio', summary: 'Análisis de posibles responsabilidades legales.' },
    { id: 'datos', label: 'Datos', href: '#06_datos_gargio', summary: 'Fuentes de datos y estadísticas relevantes.' },
    { id: 'conclusiones', label: 'Conclusiones', href: '#07_conclusiones_gargio', summary: 'Principales conclusiones y recomendaciones.' },
    { id: 'prompts', label: 'Prompts', href: '#08_prompts_gargio', summary: 'Prompts utilizados y notas metodológicas.' },
  ]

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initialTheme = storedTheme ? storedTheme === 'dark' : prefersDark
    setIsDarkMode(initialTheme)
    document.documentElement.classList.toggle('dark', initialTheme)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
    window.localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    function onDown(e) {
      if (!mobileMenuRef.current) return
      const btn = document.querySelector('[aria-controls="mobile-menu"]')
      if (menuOpen && !mobileMenuRef.current.contains(e.target) && btn && !btn.contains(e.target)) {
        setMenuOpen(false)
      }
    }

    function onScroll() {
      setIsSticky(window.scrollY > 12)
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('scroll', onScroll, { passive: true })

    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('scroll', onScroll)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <div className="min-h-screen bg-slate-50 py-10 dark:bg-slate-950 dark:text-slate-100">
      <header>
        <div className={`sticky top-4 z-40 transition-all duration-200 ${isSticky ? 'backdrop-blur-sm' : ''}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className={`overflow-hidden border border-slate-200 bg-gradient-to-r from-gargio-100 via-gargio-200 to-gargio-400 shadow-2xl shadow-slate-900/10 ring-1 ring-gargio-200/80 dark:border-gargio-500 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950 dark:ring-gargio-500/80 ${
              isSticky ? 'rounded-lg px-4 py-4 shadow-lg' : 'rounded-[2rem] px-6 py-10'
            }`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-700 dark:text-slate-300">Informe interactivo</p>
              <h1 className="mt-4 text-4xl sm:text-5xl font-semibold leading-tight text-slate-900 dark:text-slate-100">
                Informe GARGIO — Análisis legal EMCO 2023
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700/90 dark:text-slate-200/90">
                Informe y presentación web generada según rúbrica U02, con análisis de normativa, delitos, responsabilidades y recomendaciones para el caso EMCO Chile 2023.
              </p>
              {/* Desktop uses a single left sidebar menu (rendered in main). */}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsDarkMode(!isDarkMode)}
                aria-pressed={isDarkMode}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  isDarkMode
                    ? 'border border-slate-500 bg-slate-800 text-slate-100 shadow-slate-900/40 hover:bg-slate-700'
                    : 'border border-slate-300 bg-white text-slate-700 shadow-slate-500/10 hover:bg-slate-50'
                }`}
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span className="sr-only">Alternar tema</span>
              </button>

              {/* Mobile menu button */}
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md p-2 border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gargio-300 md:hidden dark:border-gargio-500 dark:bg-slate-800 dark:text-slate-100"
                aria-controls="mobile-menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span className="sr-only">Abrir menú</span>
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
            </div>
          </div>
        </div>
      </div>
      </header>

      <FeatureImages />

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        role="menu"
        aria-hidden={!menuOpen}
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          menuOpen
            ? 'max-h-[70vh] translate-y-0 opacity-100 pointer-events-auto'
            : 'max-h-0 -translate-y-2 opacity-0 pointer-events-none'
        } mt-2`}
      >
        <div className="max-w-6xl mx-auto px-4 pb-4">
          <nav className="flex flex-col gap-3">
            {sections.map((item) => (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-white/90 p-3 dark:bg-slate-800 dark:border-gargio-500">
                <a
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); setActiveSection(item.id); setMenuOpen(false) }}
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                  {item.label}
                </a>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{item.summary}</p>
              </div>
            ))}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => { setActiveSection(null); setMenuOpen(false) }}
                className="w-full rounded-md border border-slate-300 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:bg-slate-700 dark:border-gargio-500"
              >
                Mostrar todo
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Close on Escape or click outside + lock scroll when open (handled in effect) */}

      <main className="max-w-6xl mx-auto px-4">
        <div className="lg:flex lg:gap-8">
          <aside className="hidden lg:block w-72 shrink-0">
            <nav className="sticky top-28 space-y-3">
              {sections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full text-left rounded-md p-3 border ${
                    activeSection === item.id ? 'border-gargio-400 bg-gargio-50 dark:bg-slate-800' : 'border-slate-200 bg-white/90 dark:bg-slate-800'
                  }`}
                >
                  <div className="font-semibold text-slate-800 dark:text-slate-100">{item.label}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">{item.summary}</div>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setActiveSection(null)}
                className="mt-2 w-full rounded-md border border-slate-300 bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:bg-slate-700 dark:border-gargio-500"
              >
                Mostrar todo
              </button>
            </nav>
          </aside>

          <section className="flex-1 space-y-10 mt-6 lg:mt-0">
            <div id="documento" className={`${activeSection && activeSection !== 'documento' ? 'hidden' : ''}`}>
              <DocsRenderer />
            </div>
            <div id="resumen" className={`${activeSection && activeSection !== 'resumen' ? 'hidden' : ''}`}>
              <Resumen />
            </div>
            <div id="marco" className={`${activeSection && activeSection !== 'marco' ? 'hidden' : ''}`}>
              <Marco />
            </div>
            <div id="delitos" className={`${activeSection && activeSection !== 'delitos' ? 'hidden' : ''}`}>
              <Delitos />
            </div>
            <div id="comparacion" className={`${activeSection && activeSection !== 'comparacion' ? 'hidden' : ''}`}>
              <Comparacion />
            </div>
            <div id="responsabilidades" className={`${activeSection && activeSection !== 'responsabilidades' ? 'hidden' : ''}`}>
              <Responsabilidades />
            </div>
            <div id="datos" className={`${activeSection && activeSection !== 'datos' ? 'hidden' : ''}`}>
              <Datos />
            </div>
            <div id="conclusiones" className={`${activeSection && activeSection !== 'conclusiones' ? 'hidden' : ''}`}>
              <Conclusiones />
            </div>
            <div id="prompts" className={`${activeSection && activeSection !== 'prompts' ? 'hidden' : ''}`}>
              <Prompts />
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-16 border-t border-gargio-300/50 pt-6 dark:border-gargio-500/50">
        <div className="max-w-6xl mx-auto px-4 text-sm text-slate-600 sm:flex sm:items-center sm:justify-between dark:text-slate-400">
          <p>© {new Date().getFullYear()} Giovanni Alejandro Garrido Delgado</p>
          <p className="text-gargio-400 dark:text-gargio-300">Informe interactivo EMCO Chile 2023</p>
        </div>
      </footer>
    </div>
  )
}
