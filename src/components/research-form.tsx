"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Square, Search } from "lucide-react";

interface ResearchFormProps {
  onSubmit: (query: string) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export function ResearchForm({
  onSubmit,
  onCancel,
  isLoading,
}: ResearchFormProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div
        className={`
          relative flex items-center gap-3 rounded-2xl border bg-card px-5 py-3
          shadow-sm transition-all duration-300
          ${isFocused ? "border-primary/30 shadow-md shadow-primary/5" : "border-border"}
          ${isLoading ? "border-primary/20" : ""}
        `}
      >
        <Search className="h-4.5 w-4.5 shrink-0 text-muted-foreground/60" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="What would you like to research?"
          disabled={isLoading}
          className="h-10 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground/50 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {isLoading ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onCancel}
            className="shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Square className="mr-1.5 h-3 w-3 fill-current" />
            Stop
          </Button>
        ) : (
          <Button
            type="submit"
            disabled={!query.trim()}
            size="sm"
            className="shrink-0 rounded-xl px-4 disabled:opacity-30"
          >
            Research
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        )}
      </div>

      {/* Scanning line when loading */}
      {isLoading && (
        <div className="absolute bottom-0 left-5 right-5 h-px overflow-hidden rounded-full">
          <div className="animate-scan-line h-full w-1/3 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        </div>
      )}
    </form>
  );
}
