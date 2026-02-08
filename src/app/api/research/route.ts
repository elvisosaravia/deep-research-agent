import { streamText } from "ai";
import { searchWeb } from "@/lib/exa";
import { openrouter } from "@/lib/openrouter";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";

export async function POST(req: Request) {
  let body: { prompt?: string };
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const query = body.prompt?.trim();
  if (!query) {
    return new Response("Missing prompt", { status: 400 });
  }

  let sources;
  try {
    sources = await searchWeb(query, req.signal);
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return new Response("Request cancelled", { status: 499 });
    }
    if (
      error instanceof DOMException &&
      error.name === "TimeoutError"
    ) {
      return new Response(
        "Search timed out. The search service is taking too long — please try again.",
        { status: 504 }
      );
    }
    const message =
      error instanceof Error ? error.message : String(error);
    if (message.includes("rate") || message.includes("429")) {
      return new Response(
        "Rate limit reached. Please wait a moment and try again.",
        { status: 429 }
      );
    }
    console.error("Exa search failed:", error);
    return new Response(
      "Web search failed. The search service may be temporarily unavailable.",
      { status: 502 }
    );
  }

  if (sources.length === 0) {
    return new Response("No results found", { status: 404 });
  }

  const sourcesHeader = encodeURIComponent(
    JSON.stringify(
      sources.map((s) => ({
        title: s.title,
        url: s.url,
        summary: s.summary,
      }))
    )
  );

  try {
    const result = streamText({
      model: openrouter.chat("google/gemini-3-flash-preview"),
      system: buildSystemPrompt(sources),
      prompt: buildUserPrompt(query, sources),
      abortSignal: req.signal,
    });

    return result.toTextStreamResponse({
      headers: {
        "X-Sources": sourcesHeader,
      },
    });
  } catch (error) {
    console.error("Streaming failed:", error);
    return new Response("Report generation failed. Please try again.", {
      status: 500,
    });
  }
}
