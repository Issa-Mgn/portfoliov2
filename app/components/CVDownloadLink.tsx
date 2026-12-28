export function CVDownloadLink({ locale = "fr" }: { locale?: "fr" | "en" }) {
  return (
    <a
      href="/cv/CV_MIGAN_Issa.pdf"
      download="CV_Issa_Migan.pdf"
      className="inline-flex w-fit items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-md transition-all duration-300 hover:translate-y-0.5 hover:shadow-none"
      aria-label={locale === "en" ? "Download CV in French (PDF)" : "Télécharger le CV en français (PDF)"}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 2.75v9.5m0 0 3.5-3.5M10 12.25l-3.5-3.5M3.5 13.5v2.25c0 .55.45 1 1 1h11c.55 0 1-.45 1-1V13.5" />
      </svg>
      {locale === "en" ? "Download CV · FR PDF" : "Télécharger mon CV"}
    </a>
  )
}
