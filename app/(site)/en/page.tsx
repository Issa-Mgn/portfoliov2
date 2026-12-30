import { HeroV2 } from "@/app/components/HeroV2"
import { ProjectsSection } from "@/app/components/ProjectsSection"
import { AboutSectionV2 } from "@/app/components/AboutSectionV2"
import { ServicesSectionV2 } from "@/app/components/ServicesSectionV2"
import { ToolsSection } from "@/app/components/ToolsSection"
import { RecruiterContact } from "@/app/components/RecruiterContact"
import type { Metadata } from "next"
import { DOMAIN_URL } from "@/config/siteConfig"

export const metadata: Metadata = {
  title: "Issa MIGAN — Full Stack, Networking & Cybersecurity",
  description: "Portfolio of Issa MIGAN, a Full Stack Web & Mobile Developer and networking and cybersecurity student in Cotonou, Benin.",
  alternates: { canonical: `${DOMAIN_URL}/en` },
}

export default function EnglishHomePage() {
  return <main className="overflow-hidden"><HeroV2 locale="en" /><div className="border-b border-gray-200" /><ProjectsSection locale="en" /><AboutSectionV2 locale="en" /><ServicesSectionV2 locale="en" /><ToolsSection /><RecruiterContact locale="en" /></main>
}
