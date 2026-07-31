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

function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Features</h1>
        <p className="mt-4 text-muted-foreground">This page is being built out next.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
