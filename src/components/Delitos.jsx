import { AlertTriangle } from "lucide-react"
import MarkdownSection from "./MarkdownSection"

export default function Delitos() {
  return (
    <MarkdownSection
      title="Delitos tipificados"
      subtitle="Tipos de delitos del hackeo al EMCO según Ley 21.459"
      file="03_delitos_gargio.md"
      Icon={AlertTriangle}
    />
  )
}
