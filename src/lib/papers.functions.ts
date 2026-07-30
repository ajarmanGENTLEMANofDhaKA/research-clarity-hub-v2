import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type PaperIdInput = { paperId: string };

const paperIdValidator = (input: unknown): PaperIdInput => {
  const value = input as PaperIdInput;
  if (!value || typeof value.paperId !== "string" || value.paperId.length < 10) {
    throw new Error("A valid paper id is required.");
  }
  return { paperId: value.paperId };
};

/**
 * Full pipeline for one uploaded PDF:
 * download -> extract text -> AI analysis -> AI summaries -> persist.
 */
export const processPaper = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(paperIdValidator)
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    const { data: paper, error: paperError } = await supabase
      .from("papers")
      .select("id, file_path, extracted_text, title")
      .eq("id", data.paperId)
      .maybeSingle();

    if (paperError) throw new Error(paperError.message);
    if (!paper) throw new Error("Paper not found.");

    await supabase.from("papers").update({ status: "processing", error_message: null }).eq("id", paper.id);

    try {
      const { extractPdfText } = await import("./pdf/extract.server");
      const { extractAnalysis, generateSummaries } = await import("./ai/research.server");

      let text = paper.extracted_text ?? "";
      let pageCount: number | null = null;

      if (!text) {
        const { data: file, error: downloadError } = await supabase.storage
          .from("papers")
          .download(paper.file_path);
        if (downloadError || !file) throw new Error("Could not read the uploaded PDF.");

        const extracted = await extractPdfText(await file.arrayBuffer());
        text = extracted.text;
        pageCount = extracted.pageCount;
      }

      if (text.replace(/\s/g, "").length < 400) {
        throw new Error(
          "No readable text found in this PDF. Scanned or image-only papers are not supported yet.",
        );
      }

      const [analysis, summaries] = await Promise.all([extractAnalysis(text), generateSummaries(text)]);

      await supabase
        .from("analyses")
        .upsert(
          {
            paper_id: paper.id,
            user_id: userId,
            title: analysis.title,
            authors: analysis.authors,
            abstract: analysis.abstract,
            keywords: analysis.keywords,
            research_topics: analysis.research_topics,
            concepts: analysis.concepts,
            datasets: analysis.datasets,
            models: analysis.models,
            algorithms: analysis.algorithms,
            doi: analysis.doi,
            publication_year: analysis.publication_year,
            journal: analysis.journal,
            conference: analysis.conference,
            objective: analysis.objective,
            methodology: analysis.methodology,
            results: analysis.results,
            conclusion: analysis.conclusion,
            limitations: analysis.limitations,
            future_work: analysis.future_work,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "paper_id" },
        )
        .throwOnError();

      await supabase
        .from("summaries")
        .upsert(
          {
            paper_id: paper.id,
            user_id: userId,
            short_summary: summaries.short_summary,
            detailed_summary: summaries.detailed_summary,
            bullet_summary: summaries.bullet_summary,
            key_insights: summaries.key_insights,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "paper_id" },
        )
        .throwOnError();

      await supabase
        .from("papers")
        .update({
          status: "ready",
          extracted_text: text,
          page_count: pageCount,
          title: analysis.title?.trim() || paper.title,
          error_message: null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", paper.id);

      return { ok: true as const, paperId: paper.id };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Analysis failed.";
      await supabase
        .from("papers")
        .update({ status: "failed", error_message: message })
        .eq("id", paper.id);
      throw new Error(message);
    }
  });

/** Grounded Q&A over a single paper. Persists both sides of the exchange. */
export const askPaperQuestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => {
    const value = input as { paperId?: string; question?: string };
    if (!value?.paperId) throw new Error("A valid paper id is required.");
    const question = (value.question ?? "").trim();
    if (!question) throw new Error("Please enter a question.");
    if (question.length > 1000) throw new Error("Questions must be under 1000 characters.");
    return { paperId: value.paperId, question };
  })
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    const { data: paper } = await supabase
      .from("papers")
      .select("id, extracted_text")
      .eq("id", data.paperId)
      .maybeSingle();

    if (!paper?.extracted_text) throw new Error("This paper has not been analyzed yet.");

    const { data: history } = await supabase
      .from("chat_messages")
      .select("role, content")
      .eq("paper_id", paper.id)
      .order("created_at", { ascending: true })
      .limit(20);

    const { answerQuestion } = await import("./ai/research.server");
    const answer = await answerQuestion({
      paperText: paper.extracted_text,
      history: (history ?? []).map((m) => ({
        role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
        content: m.content,
      })),
      question: data.question,
    });

    await supabase.from("chat_messages").insert([
      { paper_id: paper.id, user_id: userId, role: "user", content: data.question },
      { paper_id: paper.id, user_id: userId, role: "assistant", content: answer },
    ]);

    return { answer };
  });

/** Generate APA / MLA / IEEE / BibTeX citations for a paper. */
export const buildCitations = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(paperIdValidator)
  .handler(async ({ data, context }) => {
    const { supabase } = context;

    const { data: paper } = await supabase
      .from("papers")
      .select("id, title, extracted_text")
      .eq("id", data.paperId)
      .maybeSingle();
    if (!paper?.extracted_text) throw new Error("This paper has not been analyzed yet.");

    const { data: analysis } = await supabase
      .from("analyses")
      .select("title, authors, doi, publication_year, journal, conference")
      .eq("paper_id", paper.id)
      .maybeSingle();

    const { generateCitations } = await import("./ai/citations.server");
    return generateCitations({
      metadata: { fallback_title: paper.title, ...(analysis ?? {}) },
      paperText: paper.extracted_text,
    });
  });
