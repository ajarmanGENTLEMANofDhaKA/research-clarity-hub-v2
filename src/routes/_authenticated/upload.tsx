import { useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { FileUp, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { uploadPaper, formatBytes } from "@/lib/papers.queries";
import { processPaper } from "@/lib/papers.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/upload")({
  component: UploadPage,
});

const MAX_SIZE = 25 * 1024 * 1024;

function UploadPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const analyze = useServerFn(processPaper);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState("");

  const pick = (next: File | null) => {
    if (!next) return;
    if (next.type !== "application/pdf" && !next.name.toLowerCase().endsWith(".pdf")) {
      toast.error("Only PDF files are supported.");
      return;
    }
    if (next.size > MAX_SIZE) {
      toast.error("PDFs must be smaller than 25 MB.");
      return;
    }
    setFile(next);
  };

  const start = async () => {
    if (!file || !user) return;
    setBusy(true);
    try {
      setStep("Uploading PDF…");
      const paperId = await uploadPaper(file, user.id);
      setStep("Extracting text and running AI analysis…");
      await analyze({ data: { paperId } });
      toast.success("Analysis complete");
      navigate({ to: "/papers/$id", params: { id: paperId } });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed.");
      setBusy(false);
      setStep("");
    }
  };

  return (
    <AppShell title="Upload a paper" description="Drop a research PDF and get a structured analysis in minutes.">
      <Card>
        <CardContent className="p-6">
          <div
            role="button"
            tabIndex={0}
            onClick={() => !busy && inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              pick(e.dataTransfer.files?.[0] ?? null);
            }}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors",
              dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/60",
              busy && "pointer-events-none opacity-60",
            )}
          >
            <UploadCloud className="size-10 text-primary" />
            <p className="mt-4 text-sm font-medium text-foreground">
              {file ? file.name : "Drag & drop your PDF here"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {file ? formatBytes(file.size) : "or click to browse — PDF only, up to 25 MB"}
            </p>
            <input
              ref={inputRef}
              type="file"
              aria-label="Choose a PDF to analyze"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => pick(e.target.files?.[0] ?? null)}
            />
          </div>

          {busy ? (
            <div className="mt-6 space-y-3">
              <Progress value={step.startsWith("Uploading") ? 35 : 80} />
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" /> {step}
              </p>
            </div>
          ) : (
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={start} disabled={!file}>
                <FileUp className="size-4" /> Analyze paper
              </Button>
              {file ? (
                <Button variant="ghost" onClick={() => setFile(null)}>
                  Clear
                </Button>
              ) : null}
            </div>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
