"use client"
import { BeforeAfterSliderSkeleton } from "@/app/skeletons/BeforeAfterSliderSkeleton"

import dynamic from "next/dynamic"
import Image from "next/image"
import { HeaderText } from "@/app/ui/HeaderText"
import { StaticImageData } from "next/image"

const BeforeAfterSlider = dynamic(() => import("@/app/ui/BeforeAfterSlider").then((mod) => mod.BeforeAfterSlider), {
  ssr: false,
  loading: () => <BeforeAfterSliderSkeleton />,
})

type ImgSrc = StaticImageData | string

interface BeforeAfterSectionProps {
  heroBefore: ImgSrc
  beforeAltText: string
  heroBeforeMobile: ImgSrc
  beforeMobileAltText: string
  iframe?: string
  heroAfter?: ImgSrc
  afterAltText: string
  locale?: "fr" | "en"
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  heroBefore,
  heroBeforeMobile,
  iframe,
  heroAfter,
  beforeAltText,
  beforeMobileAltText,
  afterAltText,
  locale = "fr",
}) => {
  const copy = locale === "en"
    ? { title: "Before & after.", highlight: "See the evolution.", description: "Drag the slider to compare the original interface with the finished direction." }
    : { title: "Avant & après.", highlight: "Voir l’évolution.", description: "Faites glisser le curseur pour comparer l’interface initiale et la direction finale." }
  return (
    <section className="relative border-y border-gray-200">
      <div className="inside-container-large flex flex-col gap-12 pt-12 lg:pt-16">
        <HeaderText
          title={copy.title}
          titleHighlight={copy.highlight}
          description={copy.description}
        />
        <BeforeAfterSlider
          initialPosition={70}
          before={
            <>
              <Image src={heroBefore} alt={beforeAltText} fill className="hidden rounded-xl object-contain object-center lg:block" priority sizes="80vw" />
              <Image
                src={heroBeforeMobile}
                alt={beforeMobileAltText}
                fill
                className="block rounded-xl object-contain object-center lg:hidden"
                priority
                sizes="80vw"
              />
            </>
          }
          after={
            iframe ? (
              <iframe
                title={locale === "en" ? "Before and after comparison" : "Comparaison avant et après"}
                src={iframe}
                className="h-full w-full rounded-xl border-0 bg-white"
                scrolling="no"
                loading="lazy"
                rel="nofollow noopener"
              />
            ) : (
              heroAfter && <Image src={heroAfter} alt={afterAltText} fill className="rounded-xl object-contain object-center" priority sizes="80vw" />
            )
          }
        />
      </div>
    </section>
  )
}
