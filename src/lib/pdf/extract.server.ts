import { extractText, getDocumentProxy } from "unpdf";

export type ExtractedPdf = {
  text: string;
  pageCount: number;
};

/** Extract plain text from a PDF buffer. Runs server-side only. */
export async function extractPdfText(data: ArrayBuffer): Promise<ExtractedPdf> {
  const pdf = await getDocumentProxy(new Uint8Array(data));
  const { text, totalPages } = await extractText(pdf, { mergePages: true });
  const merged = Array.isArray(text) ? text.join("\n\n") : text;

  return {
    text: merged.replace(/\u0000/g, "").replace(/[ \t]+\n/g, "\n").trim(),
    pageCount: totalPages,
  };
}
