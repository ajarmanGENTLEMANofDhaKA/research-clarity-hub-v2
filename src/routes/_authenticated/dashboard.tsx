import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { FileText, FileUp, MessageSquare, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getDashboardStats, listPapers } from "@/lib/papers.queries";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const stats = useQuery({ queryKey: ["stats"], queryFn: getDashboardStats });
  const papers = useQuery({
    queryKey: ["papers"],
    queryFn: listPapers,
    refetchInterval: (query) =>
      (query.state.data ?? []).some((p) => p.status === "uploaded" || p.status === "processing") ? 5000 : false,
  });
  const recent = (papers.data ?? []).slice(0, 5);

  const cards = [
    { label: "Papers uploaded", value: stats.data?.papers, icon: FileText },
    { label: "Papers analyzed", value: stats.data?.analyses, icon: Sparkles },
    { label: "Questions asked", value: stats.data?.questions, icon: MessageSquare },
  ];

  return (
    <AppShell
      title="Dashboard"
      description="Your research workspace at a glance."
      actions={
        <Button asChild size="sm">
          <Link to="/upload">
            <FileUp className="size-4" /> Upload
          </Link>
        </Button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.label}</CardTitle>
              <card.icon className="size-4 text-primary" />
            </CardHeader>
            <CardContent>
              {stats.isLoading ? (
                <Skeleton className="h-8 w-12" />
              ) : (
                <p className="text-3xl font-bold text-foreground">{card.value ?? 0}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Recent papers</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {papers.isLoading ? (
            <>
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </>
          ) : recent.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-8 text-center">
              <p className="text-sm text-muted-foreground">No papers yet.</p>
              <Button asChild className="mt-4" size="sm">
                <Link to="/upload">Upload your first paper</Link>
              </Button>
            </div>
          ) : (
            recent.map((paper) => (
              <Link
                key={paper.id}
                to="/papers/$id"
                params={{ id: paper.id }}
                className="flex items-center justify-between gap-3 rounded-xl border border-border/70 px-4 py-3 transition-colors hover:bg-muted/60"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{paper.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{paper.file_name}</p>
                </div>
                <Badge variant={paper.status === "ready" ? "default" : "secondary"}>{paper.status}</Badge>
              </Link>
            ))
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
