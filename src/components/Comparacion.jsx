import { Table } from "lucide-react"
import MarkdownSection from "./MarkdownSection"

export default function Comparacion() {
  return (
    <MarkdownSection
      title="Comparación de marcos regulatorios"
      subtitle="Análisis comparativo de marcos aplicables al caso EMCO Chile 2023"
      file="04_comparacion_gargio.md"
      Icon={Table}
    />
  )
}
