import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, Download, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/app-shell";
import { ConfirmDelete } from "@/components/common/confirm-delete";

import { PaperChat } from "@/components/paper/paper-chat";
import { PaperCitations } from "@/components/paper/paper-citations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { deletePaper, getAnalysis, getPaper, getSignedPdfUrl, getSummary } from "@/lib/papers.queries";
import { processPaper } from "@/lib/papers.functions";

export const Route = createFileRoute("/_authenticated/papers/$id")({
  component: PaperPage,
});

function asList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}

function Section({ title, body }: { title: string; body: unknown }) {
  if (typeof body !== "string" || !body.trim()) return null;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
      </CardContent>
    </Card>
  );
}

function Chips({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} variant="secondary" className="font-normal">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function PaperPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const reprocess = useServerFn(processPaper);

  const paper = useQuery({
    queryKey: ["paper", id],
    queryFn: () => getPaper(id),
    refetchInterval: (query) =>
      query.state.data && ["uploaded", "processing"].includes(query.state.data.status) ? 5000 : false,
  });

  const analysis = useQuery({ queryKey: ["analysis", id], queryFn: () => getAnalysis(id) });
  const summary = useQuery({ queryKey: ["summary", id], queryFn: () => getSummary(id) });
  const pdfUrl = useQuery({
    queryKey: ["pdf", id, paper.data?.file_path],
    queryFn: () => getSignedPdfUrl(paper.data!.file_path),
    enabled: Boolean(paper.data?.file_path),
  });

  const rerun = useMutation({
    mutationFn: () => reprocess({ data: { paperId: id } }),
    onSuccess: () => {
      toast.success("Analysis refreshed");
      queryClient.invalidateQueries();
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Analysis failed"),
  });

  const remove = useMutation({
    mutationFn: () => deletePaper({ id, file_path: paper.data!.file_path }),
    onSuccess: () => {
      toast.success("Paper deleted");
      queryClient.invalidateQueries({ queryKey: ["papers"] });
      navigate({ to: "/history" });
    },
  });

  if (paper.isLoading) {
    return (
      <AppShell title="Loading paper…">
        <Skeleton className="h-64 w-full" />
      </AppShell>
    );
  }

  if (!paper.data) {
    return (
      <AppShell title="Paper not found" description="This paper no longer exists.">
        <Button asChild>
          <Link to="/history">Back to library</Link>
        </Button>
      </AppShell>
    );
  }

  const a = analysis.data as Record<string, unknown> | null;
  const s = summary.data as Record<string, unknown> | null;

  return (
    <AppShell
      title={(a?.title as string) || paper.data.title}
      description={paper.data.file_name}
      actions={
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            aria-label="Re-run analysis"
            onClick={() => rerun.mutate()}
            disabled={rerun.isPending}
          >
            {rerun.isPending ? <Loader2 className="size-4 animate-spin" /> : <RefreshCw className="size-4" />}
          </Button>
          <ConfirmDelete onConfirm={() => remove.mutate()}>
            <Button
              variant="ghost"
              size="sm"
              aria-label="Delete paper"
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-4" />
            </Button>
          </ConfirmDelete>
        </div>
      }
    >

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Button asChild variant="ghost" size="sm">
          <Link to="/history">
            <ArrowLeft className="size-4" /> Library
          </Link>
        </Button>
        <Badge variant={paper.data.status === "ready" ? "default" : "secondary"}>{paper.data.status}</Badge>
        {paper.data.page_count ? <Badge variant="outline">{paper.data.page_count} pages</Badge> : null}
        {pdfUrl.data ? (
          <Button asChild variant="outline" size="sm">
            <a href={pdfUrl.data} target="_blank" rel="noreferrer">
              <Download className="size-4" /> Original PDF
            </a>
          </Button>
        ) : null}
      </div>

      {paper.data.error_message ? (
        <Card className="mb-6 border-destructive/40">
          <CardContent className="p-4 text-sm text-destructive">{paper.data.error_message}</CardContent>
        </Card>
      ) : null}

      <Tabs defaultValue="analysis">
        <TabsList className="flex-wrap">
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="chat">Ask AI</TabsTrigger>
          <TabsTrigger value="citations">Citations</TabsTrigger>
          <TabsTrigger value="pdf">PDF</TabsTrigger>
        </TabsList>

        <TabsContent value="analysis" className="mt-6 space-y-6">
          {analysis.isLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : !a ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                No analysis yet — run the analysis to extract metadata.
              </CardContent>
            </Card>
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Metadata</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <Meta label="Authors" value={asList(a.authors).join(", ")} />
                  <Meta label="Year" value={a.publication_year as string} />
                  <Meta label="Journal" value={a.journal as string} />
                  <Meta label="Conference" value={a.conference as string} />
                  <Meta label="DOI" value={a.doi as string} />
                </CardContent>
              </Card>

              <Section title="Abstract" body={a.abstract} />

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Keywords & concepts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Chips title="Keywords" items={asList(a.keywords)} />
                  <Chips title="Research topics" items={asList(a.research_topics)} />
                  <Chips title="Concepts" items={asList(a.concepts)} />
                  <Chips title="Datasets" items={asList(a.datasets)} />
                  <Chips title="Models" items={asList(a.models)} />
                  <Chips title="Algorithms" items={asList(a.algorithms)} />
                </CardContent>
              </Card>

              <div className="grid gap-6 lg:grid-cols-2">
                <Section title="Objective" body={a.objective} />
                <Section title="Methodology" body={a.methodology} />
                <Section title="Results" body={a.results} />
                <Section title="Conclusion" body={a.conclusion} />
                <Section title="Limitations" body={a.limitations} />
                <Section title="Future work" body={a.future_work} />
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="summary" className="mt-6 space-y-6">
          {summary.isLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : !s ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                No summary yet.
              </CardContent>
            </Card>
          ) : (
            <>
              <Section title="Quick summary" body={s.short_summary} />
              <Section title="Detailed summary" body={s.detailed_summary} />
              <BulletCard title="Bullet summary" items={asList(s.bullet_summary)} />
              <BulletCard title="Key insights" items={asList(s.key_insights)} />
            </>
          )}
        </TabsContent>

        <TabsContent value="chat" className="mt-6">
          <PaperChat paperId={id} />
        </TabsContent>

        <TabsContent value="citations" className="mt-6">
          <PaperCitations paperId={id} />
        </TabsContent>

        <TabsContent value="pdf" className="mt-6">
          <Card>
            <CardContent className="p-2">
              {pdfUrl.data ? (
                <iframe
                  src={pdfUrl.data}
                  title="Paper PDF"
                  className="h-[70vh] w-full rounded-lg border border-border/70"
                />
              ) : (
                <Skeleton className="h-[70vh] w-full" />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}

function Meta({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm text-foreground">{value || "Not stated"}</p>
    </div>
  );
}

function BulletCard({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
