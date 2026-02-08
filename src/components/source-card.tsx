import { ExternalLink } from "lucide-react";

interface SourceCardProps {
  index: number;
  title: string;
  url: string;
  summary: string;
}

export function SourceCard({ index, title, url, summary }: SourceCardProps) {
  const domain = new URL(url).hostname.replace("www.", "");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-64 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
    >
      <div className="flex h-full flex-col rounded-xl border border-border/60 bg-card p-4 shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/15 group-hover:shadow-md group-hover:shadow-primary/5">
        {/* Header with index and domain */}
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary/8 text-[10px] font-semibold text-primary">
              {index}
            </span>
            <span className="text-xs text-muted-foreground">{domain}</span>
          </div>
          <ExternalLink className="h-3 w-3 text-muted-foreground/0 transition-all group-hover:text-muted-foreground/60" />
        </div>

        {/* Title */}
        <h3 className="mb-1.5 line-clamp-2 text-sm font-medium leading-snug text-foreground/90 group-hover:text-foreground">
          {title}
        </h3>

        {/* Summary */}
        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground/70">
          {summary}
        </p>
      </div>
    </a>
  );
}
