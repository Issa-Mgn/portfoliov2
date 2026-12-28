import { ProjectHero } from "./ProjectHero"
import { BeforeAfterSection } from "./BeforeAfterSection"
import { ResultsSection } from "./ResultsSection"
import { ApproachSection } from "./ApproachSection"
import { LargeReview } from "../LargeReview"
import { MoreProjectsSection } from "./MoreProjectsSection"
import { ProjectData } from "../../data/project-data"
import { RecruiterContact } from "../RecruiterContact"
import { buildProjectGraphMinimal } from "@/config/schemas"
import Image from "next/image"

const ProjectDisplay: React.FC<{ projectData: ProjectData; locale?: "fr" | "en" }> = ({ projectData, locale = "fr" }) => {
  return (
    <main className="overflow-hidden">
      <script
        id="id-project-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildProjectGraphMinimal(projectData.slug, projectData, "CreativeWork", locale)),
        }}
      />
      <ProjectHero {...projectData.hero} locale={locale} />
      {projectData.preview && (
        <div className="inside-container-large pt-0!">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-gray-200 bg-slate-50 md:rounded-3xl">
            <Image
              src={projectData.preview}
              alt={typeof projectData.hero.title === "string" ? projectData.hero.title : projectData.slug}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 80vw"
              className="object-cover"
            />
          </div>
        </div>
      )}
      {projectData.beforeAfter && (
        <BeforeAfterSection
          heroBefore={projectData.beforeAfter.heroBefore}
          heroBeforeMobile={projectData.beforeAfter.heroBeforeMobile}
          iframe={projectData.beforeAfter.iframe}
          heroAfter={projectData.beforeAfter.heroAfter}
          beforeAltText={projectData.beforeAfter.beforeAltText}
          beforeMobileAltText={projectData.beforeAfter.beforeMobileAltText}
          afterAltText={projectData.beforeAfter.afterAltText}
          locale={locale}
        />
      )}
      <ResultsSection phases={projectData.phases} locale={locale} />
      <ApproachSection phases={projectData.phases} locale={locale} />
      {projectData.review.title !== "À venir" && <LargeReview {...projectData.review} locale={locale} />}
      <MoreProjectsSection locale={locale} />
      <RecruiterContact locale={locale} />
    </main>
  )
}

export default ProjectDisplay
