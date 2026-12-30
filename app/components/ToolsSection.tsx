import { Icon } from "./Icon"
import { AnimatedH2 } from "./ui/AnimatedH2"

type Tool = {
  name: string
  mark: string
  color: string
  icon?: "openai" | "google" | "x" | "antigravity"
}

const tools: Tool[] = [
  { name: "VS Code", mark: "VS", color: "#007acc" },
  { name: "Antigravity", mark: "", color: "#1d84d8", icon: "antigravity" },
  { name: "Kiro", mark: "K", color: "#4263eb" },
  { name: "Devin", mark: "D", color: "#7357ff" },
  { name: "Claude", mark: "C", color: "#c15f3c" },
  { name: "Gemini", mark: "", color: "#4285f4", icon: "google" },
  { name: "ChatGPT", mark: "", color: "#10a37f", icon: "openai" },
  { name: "Grok", mark: "", color: "#111111", icon: "x" },
  { name: "Mistral", mark: "M", color: "#f29340" },
  { name: "Qwen", mark: "Q", color: "#6750d8" },
  { name: "DeepSeek", mark: "D", color: "#2878d7" },
  { name: "Hacker AI", mark: "H", color: "#343a40" },
  { name: "PentestGPT", mark: "P", color: "#0f766e" },
  { name: "WormGPT", mark: "W", color: "#5b6b41" },
  { name: "DarkGPT", mark: "D", color: "#343434" },
  { name: "Dolphin LLM", mark: "D", color: "#2583c5" },
  { name: "Ollama", mark: "O", color: "#4b6654" },
  { name: "PentAGI", mark: "P", color: "#8057d6" },
  { name: "OpenManus", mark: "M", color: "#3771c8" },
]

export const ToolsSection = () => {
  return (
    <section id="tools" className="inside-container relative z-2">
      <AnimatedH2 className="w-full text-center">Tools</AnimatedH2>
      <div className="grid grid-cols-2 gap-3 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 md:gap-4">
        {tools.map((tool) => (
          <article key={tool.name} className="flex min-w-0 flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white px-2 py-4 text-center transition-transform duration-200 hover:-translate-y-1 sm:px-3 sm:py-5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-50">
              {tool.icon === "antigravity" ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8" fill={tool.color}>
                  <path d="M19.94 20.59c1.09.82 2.73.27 1.23-1.23C16.67 15 17.62 3 12.03 3S7.39 15 2.89 19.36c-1.64 1.64.14 2.05 1.23 1.23 4.23-2.86 3.95-7.91 7.91-7.91s3.68 5.05 7.91 7.91Z" />
                </svg>
              ) : tool.icon ? (
                <Icon name={tool.icon} width={30} height={30} className="h-7 w-7" style={{ color: tool.color }} />
              ) : (
                <span className="text-xl font-semibold tracking-tight" style={{ color: tool.color }}>
                  {tool.mark}
                </span>
              )}
            </div>
            <span className="text-xs leading-tight font-medium text-slate-700 sm:text-sm">{tool.name}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
