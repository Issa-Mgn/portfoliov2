import ProjectDisplay from "@/app/components/ProjectSection/ProjectDisplay"
import { getEnglishProject } from "@/app/data/project-data-en"
import { ALL_PROJECT_DATA } from "@/app/data/project-data"
import type { Metadata } from "next"
import { DOMAIN_URL } from "@/config/siteConfig"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return Object.keys(ALL_PROJECT_DATA).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getEnglishProject(slug)
  if (!project) return {}
  return {
    title: `Issa MIGAN — ${project.hero.title}`,
    description: typeof project.hero.description === "string" ? project.hero.description : undefined,
    alternates: { canonical: `${DOMAIN_URL}/en/projects/${slug}` },
  }
}

export default async function EnglishProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getEnglishProject(slug)
  if (!project) notFound()
  return <ProjectDisplay projectData={project} locale="en" />
}
