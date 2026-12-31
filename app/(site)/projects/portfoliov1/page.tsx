import ProjectDisplay from "@/app/components/ProjectSection/ProjectDisplay"
import { portfoliov1 } from "@/app/data/project-data"
import { Metadata } from "next"
import { SITE_SLUGS } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: "Issa MIGAN - Portfolio v1",
  description: "Portfolio v1 : ancienne version de mon portfolio avec projets web et mobile.",
  keywords: ["Portfolio v1", "Portfolio", "React", "Next.js", "Issa MIGAN"],
  alternates: { canonical: SITE_SLUGS.projectLinks.portfoliov1 },
}

export default function PortfolioV1Page() {
  return <ProjectDisplay projectData={portfoliov1} />
}
