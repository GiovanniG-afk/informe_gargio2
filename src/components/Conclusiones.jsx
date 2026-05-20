import { CheckCircle } from "lucide-react"
import MarkdownSection from "./MarkdownSection"

export default function Conclusiones() {
  return (
    <MarkdownSection
      title="Conclusiones y recomendaciones"
      subtitle="Reflexión final sobre el hackeo al EMCO Chile 2023"
      file="07_conclusiones_gargio.md"
      Icon={CheckCircle}
    />
  )
}
