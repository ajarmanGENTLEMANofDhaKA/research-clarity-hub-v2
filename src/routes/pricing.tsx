import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";


export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — AI Research Paper Assistant" },
      { name: "description", content: "Pricing for AI Research Paper Assistant, the AI workspace for reading research papers. Start free with 5 papers per day." },
      { property: "og:title", content: "Pricing — AI Research Paper Assistant" },
      { property: "og:description", content: "Start free with 5 papers per day, upgrade for unlimited analysis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const PLANS = [
  { name: "Student", price: "Free", blurb: "For trying it on a few papers.", perks: ["5 papers per day", "Analysis & summaries", "Grounded chat", "Citations"] },
  { name: "Researcher", price: "$19", blurb: "For active reading weeks.", perks: ["Unlimited papers", "Priority AI processing", "Full library & search", "Export citations"], featured: true },
  { name: "Lab", price: "$79", blurb: "For teams reading together.", perks: ["Everything in Researcher", "5 seats", "Shared library", "Email support"] },
];


function Page() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Pricing</h1>
        <p className="mt-4 text-muted-foreground">Start free. Upgrade when research season hits.</p>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <Card key={plan.name} className={plan.featured ? "border-primary shadow-lg" : undefined}>
              <CardContent className="p-6">
                <p className="text-sm font-semibold text-primary">{plan.name}</p>
                <p className="mt-3 text-3xl font-bold text-foreground">
                  {plan.price}
                  {plan.price !== "Free" ? <span className="text-sm font-normal text-muted-foreground">/mo</span> : null}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{plan.blurb}</p>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <Check className="size-4 text-primary" /> {perk}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 w-full" variant={plan.featured ? "default" : "outline"}>
                  <Link to="/auth">Get started</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

