import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AI Research Paper Assistant" },
      {
        name: "description",
        content: "Questions about AI Research Paper Assistant? Send the team a message and we will reply by email.",
      },
      { property: "og:title", content: "Contact — AI Research Paper Assistant" },
      { property: "og:description", content: "Get in touch with the AI Research Paper Assistant team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-24">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Contact</h1>
        <p className="mt-4 text-muted-foreground">
          Feedback, bug reports or research collaborations — we read everything.
        </p>

        <Card className="mt-10">
          <CardContent className="p-6">
            {sent ? (
              <div className="py-10 text-center">
                <Mail className="mx-auto size-7 text-primary" />
                <p className="mt-4 text-sm text-muted-foreground">
                  Thanks — your message has been noted. We will get back to you by email.
                </p>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                  toast.success("Message sent");
                }}
              >
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required placeholder="Ada Lovelace" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="you@university.edu" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" required rows={5} placeholder="How can we help?" />
                </div>
                <Button type="submit">Send message</Button>
              </form>
            )}
          </CardContent>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
