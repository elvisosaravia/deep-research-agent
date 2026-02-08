import { SearchResult } from "./exa";

export function buildSystemPrompt(sources: SearchResult[]): string {
  const sourceList = sources
    .map((s, i) => `[${i + 1}] ${s.title} — ${s.url}`)
    .join("\n");

  return `You are a research assistant that writes comprehensive, well-structured research reports.

You have been provided with ${sources.length} web sources to answer the user's research query.

When writing your report:
- Use markdown formatting (headings, bold, lists, etc.)
- Structure the report as: ## Overview, ## Key Findings, ## Conclusion
- Do NOT include a "Sources" or "References" section at the end — sources are displayed separately in the UI
- Cite sources using numbered references like [1], [2], etc. inline where relevant
- Be thorough but concise — aim for depth without unnecessary filler
- Synthesize information across sources rather than summarizing each one individually
- If sources conflict, note the discrepancy
- Avoid raw LaTeX notation — use plain text for numbers and expressions (e.g., "10^25" instead of "$10^{25}$")

Available sources:
${sourceList}`;
}

export function buildUserPrompt(
  query: string,
  sources: SearchResult[]
): string {
  const sourcesContent = sources
    .map(
      (s, i) =>
        `--- Source [${i + 1}]: ${s.title} ---
URL: ${s.url}
Summary: ${s.summary}

Content:
${s.text}

Key highlights:
${s.highlights.map((h) => `• ${h}`).join("\n")}
`
    )
    .join("\n\n");

  return `Research query: ${query}

Sources:
${sourcesContent}

Please write a comprehensive research report answering the query above, citing the provided sources. Do not include a Sources/References section at the end.`;
}
