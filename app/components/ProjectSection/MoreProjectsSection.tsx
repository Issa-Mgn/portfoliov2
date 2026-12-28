import { HeaderText } from "@/app/ui/HeaderText"
import { Card } from "../ProjectCard/Card"
import { Typography } from "@/app/ui/Elements"
import { Icon } from "../Icon"
import { Link } from "@/app/utils/Link"
import { ZeroUICarousel } from "../Carousel/Carousel"
import { STATIC_PROJECTS } from "@/app/(site)/projects/ProjectsStatic"

export const MoreProjectsSection = ({ locale = "fr" }: { locale?: "fr" | "en" }) => {
  return (
    <section className="inside-container relative z-2">
      <HeaderText title={locale === "en" ? "More projects" : "Autres projets"} />

      <ZeroUICarousel xlSlidesToShow={2} slidesToShow={2} mobileSlidesToShow={1} gap={24} autoplay={3000} className="mb-11 h-full w-full text-black">
        <div className="relative h-full w-full">
          <div className="card-image flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white opacity-90 transition-opacity duration-500 will-change-transform group-hover:after:opacity-0 md:rounded-3xl">
            <div className="rounded-lg bg-gray-300 p-5">
              <Icon name="plus" className="h-5 w-5 fill-white text-white" />
            </div>{" "}
            <Typography className="mt-5 max-w-xs text-center" as="p">
              {locale === "en" ? "Have an idea? Let’s turn it into your next success story." : "Une idée en tête ? Construisons ensemble votre prochain projet."}
            </Typography>
          </div>
        </div>
        {STATIC_PROJECTS.map((project) => {
          const ProjectWrapper = project.isExternal ? "a" : Link
          const projectHref = locale === "en" && !project.isExternal ? `/en${project.href}` : project.href
          const wrapperProps = project.isExternal
            ? {
                href: projectHref,
                target: "_blank",
                rel: "nofollow noopener",
                "data-text": project.dataText,
                "aria-label": project.ariaLabel,
              }
            : {
                href: projectHref,
                "data-text": project.dataText,
                "aria-label": project.ariaLabel,
                prefetch: true,
              }

          return (
            <ProjectWrapper key={project.id} {...wrapperProps}>
              <Card src={project.src} alt={project.alt} color={project.color} type={project.type} reveal={false} text={locale === "en" ? "View project" : project.text} />
            </ProjectWrapper>
          )
        })}
      </ZeroUICarousel>
    </section>
  )
}
