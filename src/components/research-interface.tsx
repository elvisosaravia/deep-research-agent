"use client";

import { useCompletion } from "@ai-sdk/react";
import { useCallback, useRef, useState } from "react";
import { ResearchForm } from "./research-form";
import { SourcesList } from "./sources-list";
import { ResearchReport } from "./research-report";
import { Button } from "@/components/ui/button";
import { RotateCcw, Globe, Sparkles } from "lucide-react";
import { Source } from "@/lib/types";

type Status = "idle" | "searching" | "streaming" | "complete" | "error";

const SUGGESTED_QUERIES = [
  {
    label: "Quantum computing breakthroughs",
    query: "Latest breakthroughs in quantum computing",
  },
  {
    label: "mRNA vaccine technology",
    query: "How does mRNA vaccine technology work?",
  },
  {
    label: "Renewable energy adoption",
    query: "State of renewable energy adoption worldwide",
  },
  {
    label: "Space exploration timeline",
    query: "History and future of space exploration",
  },
];

export function ResearchInterface() {
  const [sources, setSources] = useState<Source[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const statusRef = useRef<Status>("idle");
  const abortControllerRef = useRef<AbortController | null>(null);

  const customFetch = useCallback(
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const response = await fetch(input, {
        ...init,
        signal: controller.signal,
      });

      if (!response.ok) {
        statusRef.current = "error";
        setStatus("error");
        const text = await response.text().catch(() => "");
        setErrorMessage(
          text || "Something went wrong. Please try again."
        );
        return response;
      }

      const sourcesHeader = response.headers.get("X-Sources");
      if (sourcesHeader) {
        try {
          const parsed = JSON.parse(decodeURIComponent(sourcesHeader));
          setSources(parsed);
        } catch {
          console.error("Failed to parse sources header");
        }
      }

      statusRef.current = "streaming";
      setStatus("streaming");
      return response;
    },
    []
  );

  const { completion, complete, isLoading, setCompletion } = useCompletion({
    api: "/api/research",
    streamProtocol: "text",
    fetch: customFetch,
    onFinish() {
      setStatus("complete");
      abortControllerRef.current = null;
    },
    onError(error) {
      if (error.message === "The user aborted a request.") return;
      if (statusRef.current !== "error") {
        setStatus("error");
        setErrorMessage(error.message || "Something went wrong.");
      }
      abortControllerRef.current = null;
    },
  });

  function handleSubmit(query: string) {
    setSources([]);
    setErrorMessage("");
    setCompletion("");
    statusRef.current = "searching";
    setStatus("searching");
    complete(query);
  }

  function handleCancel() {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setStatus("idle");
    statusRef.current = "idle";
  }

  function handleNewResearch() {
    setSources([]);
    setErrorMessage("");
    setCompletion("");
    setStatus("idle");
    statusRef.current = "idle";
  }

  return (
    <div className="space-y-8">
      <ResearchForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={isLoading}
      />

      {/* Suggested queries */}
      {status === "idle" && !completion && sources.length === 0 && (
        <div className="animate-fade-up space-y-4" style={{ animationDelay: "0.15s" }}>
          <p className="text-center text-sm font-medium text-muted-foreground/70">
            Try a suggestion
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTED_QUERIES.map((q, i) => (
              <button
                key={q.query}
                onClick={() => handleSubmit(q.query)}
                className="animate-fade-up rounded-full border border-border/60 bg-card px-4 py-2 text-sm text-foreground/80 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md hover:shadow-primary/5"
                style={{ animationDelay: `${0.2 + i * 0.08}s` }}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Searching state */}
      {status === "searching" && (
        <div className="animate-fade-up flex flex-col items-center gap-3 py-8">
          <div className="flex items-center gap-1.5">
            <Globe className="h-4 w-4 animate-gentle-pulse text-primary/60" />
            <span className="text-sm font-medium text-muted-foreground">
              Searching the web
            </span>
            <span className="flex gap-0.5">
              <span className="animate-gentle-pulse h-1 w-1 rounded-full bg-primary/40" style={{ animationDelay: "0s" }} />
              <span className="animate-gentle-pulse h-1 w-1 rounded-full bg-primary/40" style={{ animationDelay: "0.3s" }} />
              <span className="animate-gentle-pulse h-1 w-1 rounded-full bg-primary/40" style={{ animationDelay: "0.6s" }} />
            </span>
          </div>
        </div>
      )}

      {/* Generating state */}
      {status === "streaming" && !completion && (
        <div className="animate-fade-up flex flex-col items-center gap-3 py-8">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 animate-gentle-pulse text-primary/60" />
            <span className="text-sm font-medium text-muted-foreground">
              Generating report
            </span>
            <span className="flex gap-0.5">
              <span className="animate-gentle-pulse h-1 w-1 rounded-full bg-primary/40" style={{ animationDelay: "0s" }} />
              <span className="animate-gentle-pulse h-1 w-1 rounded-full bg-primary/40" style={{ animationDelay: "0.3s" }} />
              <span className="animate-gentle-pulse h-1 w-1 rounded-full bg-primary/40" style={{ animationDelay: "0.6s" }} />
            </span>
          </div>
        </div>
      )}

      {/* Error state */}
      {status === "error" && (
        <div className="animate-fade-up mx-auto max-w-md rounded-xl border border-destructive/20 bg-destructive/5 p-5 text-center">
          <p className="text-sm text-destructive">{errorMessage}</p>
        </div>
      )}

      {/* Sources */}
      {sources.length > 0 && (
        <div className="animate-fade-up">
          <SourcesList sources={sources} />
        </div>
      )}

      {/* Report */}
      {completion && (
        <div className="animate-fade-up">
          <ResearchReport
            content={completion}
            isStreaming={status === "streaming"}
            sources={sources}
          />
        </div>
      )}

      {/* New research button */}
      {(status === "complete" || status === "error") && (
        <div className="animate-fade-up flex justify-center pt-2" style={{ animationDelay: "0.2s" }}>
          <Button
            variant="outline"
            onClick={handleNewResearch}
            className="rounded-full px-6"
          >
            <RotateCcw className="mr-2 h-3.5 w-3.5" />
            New Research
          </Button>
        </div>
      )}
    </div>
  );
}
