import { Users } from "lucide-react"
import MarkdownSection from "./MarkdownSection"

export default function Responsabilidades() {
  return (
    <MarkdownSection
      title="Responsabilidades legales"
      subtitle="Actores involucrados y su responsabilidad tras el hackeo al EMCO"
      file="05_responsabilidades_gargio.md"
      Icon={Users}
    />
  )
}
