import Exa from "exa-js";

let exa: Exa | null = null;

function getClient(): Exa {
  if (!exa) {
    exa = new Exa(process.env.EXA_API_KEY!);
  }
  return exa;
}

export interface SearchResult {
  title: string;
  url: string;
  summary: string;
  text: string;
  highlights: string[];
}

export async function searchWeb(
  query: string,
  signal?: AbortSignal
): Promise<SearchResult[]> {
  const timeout = AbortSignal.timeout(30_000);
  const combined = signal
    ? AbortSignal.any([signal, timeout])
    : timeout;

  const response = await getClient().searchAndContents(query, {
    type: "auto",
    numResults: 8,
    text: { maxCharacters: 1500 },
    highlights: true,
    summary: true,
    signal: combined as never,
  });

  return response.results.map((result) => ({
    title: result.title || "Untitled",
    url: result.url,
    summary: result.summary || "",
    text: result.text || "",
    highlights: result.highlights || [],
  }));
}
