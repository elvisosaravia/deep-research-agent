import { ResearchInterface } from "@/components/research-interface";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <div className="noise-bg relative min-h-screen bg-background">
      <div className="relative z-10">
        {/* Top bar */}
        <header className="mx-auto flex max-w-5xl items-center justify-between px-6 pt-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-primary"
              >
                <path
                  d="M8 1L14.5 5V11L8 15L1.5 11V5L8 1Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle cx="8" cy="8" r="2" fill="currentColor" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-wide text-foreground/70 uppercase">
              Deep Research
            </span>
          </div>
          <ThemeToggle />
        </header>

        {/* Main content */}
        <main className="mx-auto max-w-3xl px-6 pb-16 pt-20">
          <div className="animate-fade-up mb-12 text-center">
            <h1 className="font-display text-5xl leading-tight tracking-tight text-foreground sm:text-6xl">
              Research,{" "}
              <span className="italic text-primary">synthesized</span>
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-lg font-light text-muted-foreground">
              Ask any question and receive a comprehensive report with cited
              sources from across the web.
            </p>
          </div>
          <ResearchInterface />
        </main>

        {/* Footer */}
        <footer className="pb-8 text-center">
          <p className="text-xs text-muted-foreground/50">
            Powered by Exa search & Gemini
          </p>
        </footer>
      </div>
    </div>
  );
}
