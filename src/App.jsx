import React from 'react'
import Resumen from './components/Resumen'
import Marco from './components/Marco'
import Delitos from './components/Delitos'
import Comparacion from './components/Comparacion'
import Responsabilidades from './components/Responsabilidades'
import Datos from './components/Datos'
import Conclusiones from './components/Conclusiones'
import Prompts from './components/Prompts'
import DocsRenderer from './components/DocsRenderer'

export default function App() {
  return (
    <div className="min-h-screen py-10">
      <header className="max-w-6xl mx-auto px-4 mb-8">
        <h1 className="text-3xl font-bold">Informe GARGIO — Análisis legal EMCO 2023</h1>
        <p className="text-slate-600 mt-1">Informe y presentación web generada según rúbrica U02</p>
      </header>
      <main className="space-y-10 max-w-6xl mx-auto px-4">
        <Resumen />
        <Marco />
        <Delitos />
        <Comparacion />
        <Responsabilidades />
        <Datos />
        <Conclusiones />
        <Prompts />
        <DocsRenderer />
      </main>
    </div>
  )
}
