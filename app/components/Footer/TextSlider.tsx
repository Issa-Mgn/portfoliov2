"use client"

import { useEffect, useState } from "react"

export const TextSlider: React.FC<{ words: [string, string, string, string] }> = ({ words }) => {
  const [activeWord, setActiveWord] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveWord((current) => (current + 1) % words.length)
    }, 2000)

    return () => window.clearInterval(interval)
  }, [words.length])

  return (
    <span className="inline-block w-[3.6em] align-baseline" aria-live="off">
      <span key={words[activeWord]} className="footer-word inline-block">
        {words[activeWord]}
      </span>
    </span>
  )
}
