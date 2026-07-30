import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AI Research Paper Assistant" },
      { name: "description", content: "Contact for AI Research Paper Assistant, the AI workspace for reading research papers." },
      { property: "og:title", content: "Contact — AI Research Paper Assistant" },
      { property: "og:description", content: "Contact for AI Research Paper Assistant." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Contact</h1>
        <p className="mt-4 text-muted-foreground">This page is being built out next.</p>
      </main>
      <SiteFooter />
    </div>
  );
}
