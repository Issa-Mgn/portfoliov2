import ProjectDisplay from "@/app/components/ProjectSection/ProjectDisplay"
import { monitor } from "@/app/data/project-data"
import type { Metadata } from "next"
import { SITE_SLUGS } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: "Issa MIGAN — Monitor, plateforme de gestion scolaire",
  description: "Monitor est un SaaS de gestion scolaire au Bénin qui relie enseignants, administration et parents. Issa MIGAN est cofondateur et CTO.",
  alternates: { canonical: SITE_SLUGS.projectLinks.monitor },
}

export default function MonitorPage() {
  return <ProjectDisplay projectData={monitor} />
}
