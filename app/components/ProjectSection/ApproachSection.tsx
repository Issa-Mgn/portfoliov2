import { HeaderText } from "@/app/ui/HeaderText"
import { ApproachTabs } from "./ApproachTabs"

export interface Phase {
  id: number
  title: string
  subtitle: string
  description: string
  details: string[]
  icon: string
  feature: React.ReactNode
}

export const ApproachSection: React.FC<{ phases: Phase[]; locale?: "fr" | "en" }> = ({ phases, locale = "fr" }) => {
  return (
    <section className="border-y border-gray-200">
      <div className="inside-container-large">
        <HeaderText
          title={locale === "en" ? "The approach." : "La démarche."}
          titleHighlight={locale === "en" ? "How it came together." : "Comment le projet a pris forme."}
          description={locale === "en" ? "The main stages, from the first product decisions to the delivered experience." : "Les grandes étapes, des premiers choix produit jusqu’à l’expérience livrée."}
        />
        <ApproachTabs phases={phases} />
      </div>
    </section>
  )
}
