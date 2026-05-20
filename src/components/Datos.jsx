import { Lock } from "lucide-react"
import MarkdownSection from "./MarkdownSection"

export default function Datos() {
  return (
    <MarkdownSection
      title="Datos personales comprometidos"
      subtitle="Análisis según Ley 19.628 en el hackeo al EMCO Chile 2023"
      file="06_datos_gargio.md"
      Icon={Lock}
    />
  )
}
