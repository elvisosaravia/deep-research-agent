import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { Source } from "@/lib/types";
import { Children, isValidElement, ReactNode } from "react";
import { FileText } from "lucide-react";

interface ResearchReportProps {
  content: string;
  isStreaming: boolean;
  sources: Source[];
}

function processTextWithCitations(
  text: string,
  sources: Source[]
): ReactNode[] {
  const parts = text.split(/(\[\d+\])/g);
  if (parts.length === 1) return [text];

  return parts.map((part, i) => {
    const match = part.match(/^\[(\d+)\]$/);
    if (match) {
      const index = parseInt(match[1], 10) - 1;
      const source = sources[index];
      if (source) {
        return (
          <a
            key={i}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-primary/8 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary no-underline transition-colors hover:bg-primary/15"
            title={source.title}
          >
            {match[1]}
          </a>
        );
      }
    }
    return part;
  });
}

function WithCitations({
  children,
  sources,
}: {
  children: ReactNode;
  sources: Source[];
}): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      return processTextWithCitations(child, sources);
    }
    if (
      isValidElement<{ children?: ReactNode }>(child) &&
      child.props.children
    ) {
      return {
        ...child,
        props: {
          ...child.props,
          children: (
            <WithCitations sources={sources}>
              {child.props.children}
            </WithCitations>
          ),
        },
      };
    }
    return child;
  });
}

export function ResearchReport({
  content,
  isStreaming,
  sources,
}: ResearchReportProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-muted-foreground/60" />
        <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
          Report
        </h2>
        {isStreaming && (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
            Writing...
          </span>
        )}
      </div>
      <div className="rounded-xl border border-border/60 bg-card shadow-sm">
        <div className="p-6 sm:p-8">
          <article className="research-prose prose prose-sm dark:prose-invert max-w-none prose-headings:font-display prose-headings:tracking-tight prose-h2:mt-8 prose-h2:text-xl prose-h3:text-base prose-p:leading-relaxed prose-a:font-normal prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex]}
              components={{
                p: ({ children }) => (
                  <p>
                    <WithCitations sources={sources}>
                      {children}
                    </WithCitations>
                  </p>
                ),
                li: ({ children }) => (
                  <li>
                    <WithCitations sources={sources}>
                      {children}
                    </WithCitations>
                  </li>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
            {isStreaming && (
              <span className="animate-cursor-blink ml-0.5 inline-block h-4 w-0.5 bg-primary/60" />
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
