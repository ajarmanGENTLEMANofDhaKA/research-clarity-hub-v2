import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AI Research Paper Assistant" },
      { name: "description", content: "About for AI Research Paper Assistant, the AI workspace for reading research papers." },
      { property: "og:title", content: "About — AI Research Paper Assistant" },
      { property: "og:description", content: "About for AI Research Paper Assistant." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">About</h1>
        <div className="mt-6 space-y-5 text-muted-foreground">
          <p>
            AI Research Paper Assistant exists because reading research is slow, and the slow part is rarely
            the thinking — it is finding the objective, the method, the numbers and the caveats buried in
            thirty pages of dense prose.
          </p>
          <p>
            Upload a PDF and the assistant extracts its full text, pulls out structured metadata and findings,
            writes layered summaries, and lets you interrogate the paper in plain language. Every answer is
            grounded strictly in the paper itself: when the text does not answer a question, the assistant
            says so instead of guessing.
          </p>
          <p>
            Your papers are private. Files are stored in an access-controlled bucket, and every record is
            scoped to your account.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

