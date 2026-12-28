import ProjectDisplay from "@/app/components/ProjectSection/ProjectDisplay"
import { getHere } from "@/app/data/project-data"
import type { Metadata } from "next"
import { SITE_SLUGS } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: "Issa MIGAN — Get-Here",
  description: "Get-Here : site e-commerce réalisé pour un client, avec des articles de toute sorte.",
  keywords: ["Get-Here", "E-commerce", "Site web", "Projet client", "Issa MIGAN"],
  alternates: { canonical: SITE_SLUGS.projectLinks["get-here"] },
}

export default function GetHerePage() {
  return <ProjectDisplay projectData={getHere} />
}
