import { runStructured, runText } from "./gateway.server";

const MAX_CONTEXT_CHARS = 120_000;

export function trimPaperText(text: string): string {
  return text.length > MAX_CONTEXT_CHARS ? `${text.slice(0, MAX_CONTEXT_CHARS)}\n\n[truncated]` : text;
}

const stringArray = { type: "array", items: { type: "string" } } as const;
const nullableString = { type: ["string", "null"] } as const;

export type PaperAnalysis = {
  title: string | null;
  authors: string[];
  abstract: string | null;
  keywords: string[];
  research_topics: string[];
  concepts: string[];
  datasets: string[];
  models: string[];
  algorithms: string[];
  doi: string | null;
  publication_year: string | null;
  journal: string | null;
  conference: string | null;
  objective: string | null;
  methodology: string | null;
  results: string | null;
  conclusion: string | null;
  limitations: string | null;
  future_work: string | null;
};

const analysisSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    title: nullableString,
    authors: stringArray,
    abstract: nullableString,
    keywords: stringArray,
    research_topics: stringArray,
    concepts: stringArray,
    datasets: stringArray,
    models: stringArray,
    algorithms: stringArray,
    doi: nullableString,
    publication_year: nullableString,
    journal: nullableString,
    conference: nullableString,
    objective: nullableString,
    methodology: nullableString,
    results: nullableString,
    conclusion: nullableString,
    limitations: nullableString,
    future_work: nullableString,
  },
  required: [
    "title",
    "authors",
    "abstract",
    "keywords",
    "research_topics",
    "concepts",
    "datasets",
    "models",
    "algorithms",
    "doi",
    "publication_year",
    "journal",
    "conference",
    "objective",
    "methodology",
    "results",
    "conclusion",
    "limitations",
    "future_work",
  ],
} as const;

const ANALYSIS_INSTRUCTIONS = `You are an academic research analyst. You extract structured metadata and findings from a research paper.

Rules:
- Use ONLY information present in the provided paper text.
- Use null for any single field that the paper does not state, and an empty array for missing lists.
- Never invent authors, DOIs, venues, datasets or numbers.
- Narrative fields (objective, methodology, results, conclusion, limitations, future_work) should be 2-5 clear sentences of plain prose, no markdown headings.
- keywords: technical terms. research_topics: broader fields. concepts: important ideas explained in the paper.
- Keep each list under 12 items.`;

export async function extractAnalysis(paperText: string): Promise<PaperAnalysis> {
  return runStructured<PaperAnalysis>({
    instructions: ANALYSIS_INSTRUCTIONS,
    schemaName: "paper_analysis",
    schema: analysisSchema as unknown as Record<string, unknown>,
    input: `Paper text:\n\n${trimPaperText(paperText)}`,
  });
}

export type PaperSummaries = {
  short_summary: string;
  detailed_summary: string;
  bullet_summary: string[];
  key_insights: string[];
};

const summarySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    short_summary: { type: "string" },
    detailed_summary: { type: "string" },
    bullet_summary: stringArray,
    key_insights: stringArray,
  },
  required: ["short_summary", "detailed_summary", "bullet_summary", "key_insights"],
} as const;

const SUMMARY_INSTRUCTIONS = `You summarize academic papers for students and researchers. Ground every statement in the supplied text and never add outside claims.

Produce:
- short_summary: 2-3 sentences, plain language.
- detailed_summary: 3-4 paragraphs covering context, method, results and significance. Plain prose, no headings.
- bullet_summary: 5-8 concise bullets.
- key_insights: 3-6 takeaways a researcher would cite.`;

export async function generateSummaries(paperText: string): Promise<PaperSummaries> {
  return runStructured<PaperSummaries>({
    instructions: SUMMARY_INSTRUCTIONS,
    schemaName: "paper_summaries",
    schema: summarySchema as unknown as Record<string, unknown>,
    input: `Paper text:\n\n${trimPaperText(paperText)}`,
  });
}

const CHAT_INSTRUCTIONS = `You answer questions about ONE research paper, using only the paper text provided in this conversation.

Hard rules:
- If the paper does not contain the answer, reply exactly that the paper does not cover it, and suggest what it does say instead.
- Never use outside knowledge, never guess numbers, never invent citations.
- Quote short phrases from the paper when helpful.
- Answer in clear markdown, usually under 200 words.`;

export async function answerQuestion(input: {
  paperText: string;
  history: Array<{ role: "user" | "assistant"; content: string }>;
  question: string;
}): Promise<string> {
  const transcript = input.history
    .map((m) => `${m.role === "user" ? "Question" : "Answer"}: ${m.content}`)
    .join("\n\n");

  return runText({
    instructions: CHAT_INSTRUCTIONS,
    input: `Paper text:\n\n${trimPaperText(input.paperText)}\n\n---\nPrevious conversation:\n${
      transcript || "(none)"
    }\n\n---\nNew question: ${input.question}`,
  });
}
