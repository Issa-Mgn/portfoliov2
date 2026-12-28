import { WorkHero } from "../../projects/WorkHero"
import { ProjectsStatic } from "../../projects/ProjectsStatic"
import { RecruiterContact } from "@/app/components/RecruiterContact"
import type { Metadata } from "next"
import { DOMAIN_URL } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: "Issa MIGAN — Projects & Work",
  description: "Web, mobile and AI projects by Issa MIGAN, a Full Stack Developer based in Cotonou, Benin.",
  alternates: { canonical: `${DOMAIN_URL}/en/projects` },
}

export default function EnglishProjectsPage() {
  return <main className="relative z-1"><WorkHero locale="en" /><ProjectsStatic locale="en" /><RecruiterContact locale="en" /></main>
}
