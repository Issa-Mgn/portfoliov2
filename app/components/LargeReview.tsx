import { AnimatedInView } from "./ui/AnimatedInView"
import { ClientInfoCard } from "./ClientInfoCard"
import { type ReviewProps } from "../data/review-data"

export function LargeReview({ quote, name, title, img, locale = "fr" }: ReviewProps & { locale?: "fr" | "en" }) {
  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="inside mx-auto max-w-6xl px-4 py-16 md:px-6 lg:px-8">
        <AnimatedInView element="div" fadeDirection="bottom" className="flex flex-col items-center gap-6 text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-slate-400">{locale === "en" ? "CLIENT REVIEW" : "TÉMOIGNAGE CLIENT"}</p>
          {/* Quote */}
          <blockquote className="relative mt-12 max-w-3xl p-6 text-xl leading-6 tracking-tight text-balance text-slate-700 md:text-2xl">
            <p>{quote}</p>
          </blockquote>

          {/* Client Info Card */}
          <ClientInfoCard img={img} name={name} title={title} />
        </AnimatedInView>
      </div>
    </section>
  )
}
