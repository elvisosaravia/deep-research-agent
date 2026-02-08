import { SourceCard } from "./source-card";
import { Source } from "@/lib/types";
import { BookOpen } from "lucide-react";

interface SourcesListProps {
  sources: Source[];
}

export function SourcesList({ sources }: SourcesListProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <BookOpen className="h-4 w-4 text-muted-foreground/60" />
        <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Sources
        </h2>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
          {sources.length}
        </span>
      </div>
      <div className="source-scroll -mx-6 flex gap-3 overflow-x-auto px-6 pb-3">
        {sources.map((source, i) => (
          <div
            key={source.url}
            className="animate-slide-in shrink-0"
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <SourceCard
              index={i + 1}
              title={source.title}
              url={source.url}
              summary={source.summary}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
