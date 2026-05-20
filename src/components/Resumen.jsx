import { FileText } from "lucide-react"
import MarkdownSection from "./MarkdownSection"

export default function Resumen() {
  return (
    <MarkdownSection
      title="Resumen ejecutivo"
      subtitle="Caso EMCO Chile 2023"
      file="01_resumen_gargio.md"
      Icon={FileText}
    />
  )
}
