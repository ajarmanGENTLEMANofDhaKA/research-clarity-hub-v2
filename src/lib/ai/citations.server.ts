import { runStructured } from "./gateway.server";
import { trimPaperText } from "./research.server";

export type CitationSet = {
  apa: string;
  mla: string;
  ieee: string;
  bibtex: string;
};

const citationSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    apa: { type: "string" },
    mla: { type: "string" },
    ieee: { type: "string" },
    bibtex: { type: "string" },
  },
  required: ["apa", "mla", "ieee", "bibtex"],
} as const;

const CITATION_INSTRUCTIONS = `You are a citation formatter. Build citations for one paper using ONLY the supplied metadata and paper text.

Rules:
- Follow APA 7th, MLA 9th and IEEE styles exactly.
- If a field is unknown, use "n.d." for the year and omit unknown venue/DOI parts rather than inventing them.
- bibtex must be a valid @article or @inproceedings entry with a lowercase citation key.
- Return the citation strings only, with no surrounding commentary.`;

export async function generateCitations(input: {
  metadata: Record<string, unknown>;
  paperText: string;
}): Promise<CitationSet> {
  return runStructured<CitationSet>({
    instructions: CITATION_INSTRUCTIONS,
    schemaName: "citations",
    schema: citationSchema as unknown as Record<string, unknown>,
    input: `Known metadata (JSON):\n${JSON.stringify(input.metadata, null, 2)}\n\nFirst part of the paper:\n${trimPaperText(
      input.paperText,
    ).slice(0, 8000)}`,
  });
}
