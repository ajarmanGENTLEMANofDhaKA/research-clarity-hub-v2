import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, FileSearch, MessageSquare, Quote, Sparkles, Tags } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Card, CardContent } from "@/components/ui/card";


export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — AI Research Paper Assistant" },
      { name: "description", content: "Features for AI Research Paper Assistant, the AI workspace for reading research papers." },
      { property: "og:title", content: "Features — AI Research Paper Assistant" },
      { property: "og:description", content: "Features for AI Research Paper Assistant." },
    ],
  }),
  component: Page,
});

const FEATURES = [
  { icon: FileSearch, title: "Structured analysis", body: "Objective, methodology, results, conclusion, limitations and future work extracted from the full text." },
  { icon: Sparkles, title: "Layered summaries", body: "Quick, detailed, bullet and key-insight views so you can skim or go deep." },
  { icon: MessageSquare, title: "Grounded chat", body: "Ask anything about the paper. Answers cite the paper and refuse to guess." },
  { icon: Quote, title: "Instant citations", body: "APA, MLA, IEEE and BibTeX generated from extracted metadata, ready to copy." },
  { icon: Tags, title: "Keyword extraction", body: "Keywords, research topics, concepts, datasets, models and algorithms as chips." },
  { icon: BookOpen, title: "Personal library", body: "Every paper stored privately, searchable, with the original PDF one click away." },
];

function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Features</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Everything you need to go from a dense PDF to a working understanding of the research.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title}>
              <CardContent className="p-6">
                <feature.icon className="size-6 text-primary" />
                <h2 className="mt-4 text-base font-semibold text-foreground">{feature.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{feature.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );

}
