import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Copy, Loader2, Quote } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { buildCitations } from "@/lib/papers.functions";

type CitationSet = { apa: string; mla: string; ieee: string; bibtex: string };
const STYLES: Array<{ key: keyof CitationSet; label: string }> = [
  { key: "apa", label: "APA" },
  { key: "mla", label: "MLA" },
  { key: "ieee", label: "IEEE" },
  { key: "bibtex", label: "BibTeX" },
];

export function PaperCitations({ paperId }: { paperId: string }) {
  const build = useServerFn(buildCitations);
  const [citations, setCitations] = useState<CitationSet | null>(null);

  const generate = useMutation({
    mutationFn: () => build({ data: { paperId } }),
    onSuccess: (data) => setCitations(data as CitationSet),
    onError: (error) =>
      toast.error(error instanceof Error ? error.message : "Could not generate citations."),
  });

  const copy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    toast.success("Copied to clipboard");
  };

  return (
    <Card>
      <CardContent className="p-5">
        {!citations ? (
          <div className="rounded-xl border border-dashed border-border p-10 text-center">
            <Quote className="mx-auto size-6 text-primary" />
            <p className="mt-3 text-sm text-muted-foreground">
              Generate ready-to-paste citations in APA, MLA, IEEE and BibTeX.
            </p>
            <Button className="mt-4" onClick={() => generate.mutate()} disabled={generate.isPending}>
              {generate.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
              Generate citations
            </Button>
          </div>
        ) : (
          <Tabs defaultValue="apa">
            <TabsList>
              {STYLES.map((style) => (
                <TabsTrigger key={style.key} value={style.key}>
                  {style.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {STYLES.map((style) => (
              <TabsContent key={style.key} value={style.key} className="mt-4">
                <pre className="whitespace-pre-wrap rounded-xl bg-muted p-4 text-sm text-foreground">
                  {citations[style.key]}
                </pre>
                <Button variant="outline" size="sm" className="mt-3" onClick={() => copy(citations[style.key])}>
                  <Copy className="size-4" /> Copy {style.label}
                </Button>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}
