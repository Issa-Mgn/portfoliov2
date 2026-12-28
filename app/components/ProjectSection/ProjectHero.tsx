import { H1, Typography } from "@/app/ui/Elements"
import Link from "next/link"
import { Icon } from "../Icon"
import { ProjectHeroProps } from "@/app/data/project-data"

export const ProjectHero: React.FC<ProjectHeroProps & { locale?: "fr" | "en" }> = ({ title, client, year, description, categories, link, actions, locale = "fr" }) => {
  const copy = locale === "en" ? { client: "Client", year: "Year", scope: "Scope of work", live: "View live project" } : { client: "Client", year: "Année", scope: "Périmètre", live: "Voir le projet en ligne" }
  return (
    <section className="inside-container-large relative z-2 flex max-w-2xl flex-col gap-8">
      <H1 variant="medium" className="wrap-break-word">
        {title}
      </H1>
      <Typography as="div" size="xs" className="flex gap-4 text-sm">
        <div className="flex gap-2">
          <span>{copy.client}</span>
          <span className="font-medium text-black!">{client}</span>
        </div>
        <div className="flex gap-2">
          <span>{copy.year}</span>
          <span className="font-medium text-black">{year}</span>
        </div>
      </Typography>
      <Typography as="p" size="sm" className="leading-normal! text-black!">
        {description}
      </Typography>
      {actions && actions.length > 0 && (
        <div className="flex flex-wrap gap-3" aria-label={locale === "en" ? "Get Monitor" : "Télécharger Monitor"}>
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="bubble-hover inline-flex min-h-11 items-center justify-center rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-md transition-all duration-300 hover:translate-y-0.5 hover:shadow-none"
            >
              {action.label}
              <Icon name="arrow-right" className="ml-1.5 h-3 w-3" />
            </Link>
          ))}
        </div>
      )}
      <Typography as="div" size="xs" className="flex flex-col gap-2 leading-normal! text-black!">
        <p className="font-medium">{copy.scope}</p>
        <ul className="flex flex-wrap gap-2 text-xs font-medium text-slate-800">
          {categories.map((item) => (
            <li key={item} className="z-0 w-fit rounded-full border border-gray-200 bg-white px-4 py-1.5">
              {item}
            </li>
          ))}
        </ul>
      </Typography>
      {!actions?.length && <Link
        href={link}
        title={`${copy.live} — ${client}`}
        target="_blank"
        rel="nofollow noopener"
        className="underline-hover flex w-fit items-center gap-1 text-lg text-nowrap text-black"
      >
        {copy.live}
        <Icon name="arrow-right" className="h-3 w-3" />
      </Link>}
    </section>
  )
}
