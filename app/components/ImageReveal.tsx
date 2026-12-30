import Image, { ImageProps } from "next/image"
import { ReactElement } from "react"
import { Socials } from "./Socials"
import { socialLinks } from "../data/social-links"
import { MotionDiv } from "../utils/lazy-ui"

interface ImageRevealProps extends Omit<ImageProps, "placeholder"> {
  className?: string
  expand?: boolean
}

export function ImageReveal({ className = "", expand = false, ...img }: ImageRevealProps): ReactElement {
  return (
    <div className={`relative ${expand ? "w-full max-w-none" : "max-w-60"} overflow-hidden rounded-2xl ${className} `}>
      <MotionDiv
        initial={{ x: "100%" }}
        whileInView={{ x: 0 }}
        transition={{ duration: 0.3, type: "spring", bounce: 0 }}
        style={{
          transformOrigin: "right",
        }}
        className="absolute inset-0 bg-slate-900"
        viewport={{ once: true, margin: "0px", amount: 0 }}
      />

      {/* IMAGE ------------------------------------------------------*/}
      <MotionDiv
        initial={{ x: "100%" }}
        whileInView={{ x: 0 }}
        transition={{ duration: 0.5, delay: 0.3, type: "spring", bounce: 0 }}
        style={{ transformOrigin: "right" }}
        className="absolute inset-0"
        viewport={{ once: true, margin: "0px", amount: 0 }}
      >
        <Socials socialLinks={socialLinks} className="absolute bottom-4 left-1/2 z-5 -translate-x-1/2" iconClassName="md:opacity-95 hover:opacity-100" />
        <Image
          id="headshot"
          {...img}
          fill
          alt="Issa MIGAN Profile Photo"
          className={`rounded-2xl object-cover`}
          sizes="(max-width: 560px) 300px, (max-width: 768px) 500px, 50vw"
        />
      </MotionDiv>
    </div>
  )
}
