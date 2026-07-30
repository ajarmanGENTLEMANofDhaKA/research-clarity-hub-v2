import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookMarked,
  Brain,
  FileSearch,
  MessageSquareText,
  Quote,
  Sparkles,
  Upload,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Research Paper Assistant — Understand any paper in minutes" },
      {
        name: "description",
        content:
          "Upload a research PDF and get structured analysis, summaries, keywords, citations and grounded answers powered by AI.",
      },
      { property: "og:title", content: "AI Research Paper Assistant" },
      {
        property: "og:description",
        content:
          "Upload a research PDF and get structured analysis, summaries, citations and grounded answers.",
      },
    ],
  }),
  component: HomePage,
});

const features = [
  {
    icon: FileSearch,
    title: "Structured analysis",
    body: "Title, authors, venue, DOI, datasets, models and algorithms extracted into a clean, scannable record.",
  },
  {
    icon: Sparkles,
    title: "Layered summaries",
    body: "A two-line abstract, bullet digest, key insights and a full narrative summary — pick the depth you need.",
  },
  {
    icon: MessageSquareText,
    title: "Grounded chat",
    body: "Ask anything about the paper. Answers cite only what the PDF actually says, never outside guesses.",
  },
  {
    icon: Quote,
    title: "Instant citations",
    body: "APA, MLA, IEEE and BibTeX generated from the extracted metadata and ready to copy.",
  },
  {
    icon: BookMarked,
    title: "Searchable library",
    body: "Every paper you analyze stays organized with status, keywords and full analysis history.",
  },
  {
    icon: Brain,
    title: "Keyword intelligence",
    body: "Topics, concepts and technical terms surfaced as chips so you can map a field fast.",
  },
];

const steps = [
  { icon: Upload, title: "Upload the PDF", body: "Drag in any text-based research paper up to 25 MB." },
  { icon: Brain, title: "AI reads it", body: "Text is extracted and analyzed into structured research data." },
  { icon: MessageSquareText, title: "Work with it", body: "Summarize, cite, question and revisit whenever you need." },
];

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-border/60">
          <div className="grid-backdrop absolute inset-0 opacity-70" aria-hidden />
          <div className="relative mx-auto w-full max-w-7xl px-5 py-24 text-center sm:py-32">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Sparkles className="size-3.5" /> Research, decoded
            </span>
            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
              Understand any research paper in{" "}
              <span className="brand-gradient-text">minutes, not evenings</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Upload a PDF and get a structured breakdown, layered summaries, ready-to-paste
              citations and a chat assistant that answers strictly from the paper.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="h-12 px-7 text-base">
                <Link to="/auth" search={{ mode: "signup" }}>
                  Analyze your first paper <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
                <Link to="/features">See how it works</Link>
              </Button>
            </div>

            <div className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-3">
              {steps.map((step) => (
                <div key={step.title} className="glass-panel rounded-2xl p-5 text-left">
                  <step.icon className="size-5 text-primary" />
                  <p className="mt-3 text-sm font-semibold text-foreground">{step.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything you need to read critically
            </h2>
            <p className="mt-4 text-muted-foreground">
              Built for students, researchers and analysts who need to move through literature
              quickly without losing accuracy.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/70 transition-shadow hover:shadow-lg">
                <CardContent className="space-y-3 p-6">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="size-5" />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="px-5 pb-24">
          <div className="brand-gradient-surface mx-auto flex w-full max-w-7xl flex-col items-center gap-5 rounded-3xl px-8 py-16 text-center">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-navy-foreground sm:text-4xl">
              Your next literature review starts with one upload
            </h2>
            <p className="max-w-xl text-sm text-navy-foreground/80">
              Free to start. Your papers stay private to your account.
            </p>
            <Button asChild size="lg" variant="secondary" className="h-12 px-7 text-base">
              <Link to="/auth" search={{ mode: "signup" }}>
                Create your account
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
