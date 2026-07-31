import { supabase } from "@/integrations/supabase/client";

export type PaperRow = {
  id: string;
  title: string;
  file_name: string;
  file_path: string;
  file_size: number;
  page_count: number | null;
  status: string;
  error_message: string | null;
  created_at: string;
};

export async function listPapers(): Promise<PaperRow[]> {
  const { data, error } = await supabase
    .from("papers")
    .select("id, title, file_name, file_path, file_size, page_count, status, error_message, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as PaperRow[];
}

export async function getPaper(id: string): Promise<PaperRow | null> {
  const { data, error } = await supabase
    .from("papers")
    .select("id, title, file_name, file_path, file_size, page_count, status, error_message, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as PaperRow | null) ?? null;
}

export async function getAnalysis(paperId: string) {
  const { data, error } = await supabase
    .from("analyses")
    .select("*")
    .eq("paper_id", paperId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function getSummary(paperId: string) {
  const { data, error } = await supabase
    .from("summaries")
    .select("*")
    .eq("paper_id", paperId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function getMessages(paperId: string) {
  const { data, error } = await supabase
    .from("chat_messages")
    .select("id, role, content, created_at")
    .eq("paper_id", paperId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getSignedPdfUrl(filePath: string) {
  const { data, error } = await supabase.storage.from("papers").createSignedUrl(filePath, 60 * 60);
  if (error) throw new Error(error.message);
  return data.signedUrl;
}

export async function deletePaper(paper: { id: string; file_path: string }) {
  await supabase.storage.from("papers").remove([paper.file_path]);
  const { error } = await supabase.from("papers").delete().eq("id", paper.id);
  if (error) throw new Error(error.message);
}

export async function uploadPaper(file: File, userId: string): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "pdf";
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("papers")
    .upload(path, file, { contentType: "application/pdf", upsert: false });
  if (uploadError) throw new Error(uploadError.message);

  const { data, error } = await supabase
    .from("papers")
    .insert({
      user_id: userId,
      title: file.name.replace(/\.pdf$/i, ""),
      file_name: file.name,
      file_path: path,
      file_size: file.size,
      status: "uploaded",
    })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return data.id as string;
}

export async function getDashboardStats() {
  const [papers, analyses, messages] = await Promise.all([
    supabase.from("papers").select("id", { count: "exact", head: true }),
    supabase.from("analyses").select("id", { count: "exact", head: true }),
    supabase.from("chat_messages").select("id", { count: "exact", head: true }).eq("role", "user"),
  ]);
  return {
    papers: papers.count ?? 0,
    analyses: analyses.count ?? 0,
    questions: messages.count ?? 0,
  };
}

export function formatBytes(bytes: number) {
  if (!bytes) return "—";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}
