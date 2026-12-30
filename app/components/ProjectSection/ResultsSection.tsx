import { HeaderText } from "@/app/ui/HeaderText"
import type { Phase } from "./ApproachSection"

interface ResultsSectionProps {
  phases: Phase[]
  locale?: "fr" | "en"
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({ phases, locale = "fr" }) => {
  const copy = locale === "en"
    ? { title: "The outcome.", highlight: "Built around real needs.", description: "A closer look at the decisions that shaped the product and the value each part brings." }
    : { title: "Le résultat.", highlight: "Pensé pour le besoin réel.", description: "Un aperçu des choix qui ont façonné le produit et de la valeur apportée par chaque fonctionnalité." }

  return (
    <section className="border-y border-gray-200 bg-slate-50/60">
      <div className="inside-container-large">
        <HeaderText title={copy.title} titleHighlight={copy.highlight} description={copy.description} />

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {phases.map((phase, index) => (
            <article key={phase.id} className="group flex min-h-64 flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-7 md:text-left">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.16em] text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                <span className="h-px w-10 bg-slate-200 transition-all duration-300 group-hover:w-16 group-hover:bg-slate-500" />
              </div>
              <div className="mt-10">
                <p className="mb-2 text-xs font-medium tracking-wide text-slate-500">{phase.subtitle}</p>
                <h3 className="mb-3 text-xl leading-tight font-medium text-slate-900">{phase.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{phase.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
