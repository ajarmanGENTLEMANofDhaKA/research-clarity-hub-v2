import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/app-shell";
import { ConfirmDelete } from "@/components/common/confirm-delete";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { deletePaper, formatBytes, listPapers, type PaperRow } from "@/lib/papers.queries";

export const Route = createFileRoute("/_authenticated/history")({
  component: HistoryPage,
});

function HistoryPage() {
  const [query, setQuery] = useState("");
  const queryClient = useQueryClient();
  const papers = useQuery({
    queryKey: ["papers"],
    queryFn: listPapers,
    refetchInterval: (query) =>
      (query.state.data ?? []).some((p) => p.status === "uploaded" || p.status === "processing") ? 5000 : false,
  });

  const remove = useMutation({
    mutationFn: (paper: PaperRow) => deletePaper(paper),
    onSuccess: () => {
      toast.success("Paper deleted");
      queryClient.invalidateQueries({ queryKey: ["papers"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Delete failed"),
  });

  const filtered = (papers.data ?? []).filter((p) =>
    `${p.title} ${p.file_name}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <AppShell title="Library" description="Every paper you have uploaded and analyzed.">
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search papers…"
          className="pl-9"
        />
      </div>

      {papers.isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center">
            <p className="text-sm text-muted-foreground">No papers found.</p>
            <Button asChild className="mt-4" size="sm">
              <Link to="/upload">Upload a paper</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((paper) => (
            <Card key={paper.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <Link
                    to="/papers/$id"
                    params={{ id: paper.id }}
                    className="truncate text-sm font-semibold text-foreground hover:text-primary"
                  >
                    {paper.title}
                  </Link>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {paper.file_name} · {formatBytes(paper.file_size)} ·{" "}
                    {new Date(paper.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={paper.status === "ready" ? "default" : "secondary"}>{paper.status}</Badge>
                  <ConfirmDelete onConfirm={() => remove.mutate(paper)}>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${paper.title}`}
                      className="min-h-11 min-w-11 text-muted-foreground hover:text-destructive"
                      disabled={remove.isPending}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </ConfirmDelete>
                </div>

              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </AppShell>
  );
}
