import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Send, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { getMessages } from "@/lib/papers.queries";
import { askPaperQuestion } from "@/lib/papers.functions";
import { cn } from "@/lib/utils";

const STARTERS = [
  "What problem does this paper solve?",
  "Explain the methodology in simple terms.",
  "What are the main limitations?",
  "What datasets and models were used?",
];

export function PaperChat({ paperId }: { paperId: string }) {
  const queryClient = useQueryClient();
  const ask = useServerFn(askPaperQuestion);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const messages = useQuery({ queryKey: ["messages", paperId], queryFn: () => getMessages(paperId) });

  const send = useMutation({
    mutationFn: (question: string) => ask({ data: { paperId, question } }),
    onSuccess: () => {
      setInput("");
      queryClient.invalidateQueries({ queryKey: ["messages", paperId] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Could not answer that."),
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.data, send.isPending]);

  const submit = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || send.isPending) return;
    send.mutate(trimmed);
  };

  return (
    <Card>
      <CardContent className="flex h-[560px] flex-col gap-4 p-5">
        <div className="flex-1 space-y-4 overflow-y-auto pr-1">
          {messages.isLoading ? (
            <Skeleton className="h-20 w-full" />
          ) : (messages.data ?? []).length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-6 text-center">
              <Sparkles className="mx-auto size-6 text-primary" />
              <p className="mt-3 text-sm text-muted-foreground">
                Ask anything about this paper — answers stay grounded in its text.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {STARTERS.map((starter) => (
                  <Button key={starter} variant="outline" size="sm" onClick={() => submit(starter)}>
                    {starter}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            (messages.data ?? []).map((message) => (
              <div
                key={message.id}
                className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground",
                  )}
                >
                  {message.role === "user" ? (
                    message.content
                  ) : (
                    <div className="prose prose-sm max-w-none dark:prose-invert [&_p]:my-2">
                      <ReactMarkdown>{message.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          {send.isPending ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" /> Reading the paper…
            </div>
          ) : null}
          <div ref={bottomRef} />
        </div>

        <form
          className="flex items-end gap-2 border-t border-border/70 pt-4"
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
        >
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit(input);
              }
            }}
            rows={2}
            placeholder="Ask a question about this paper…"
            className="resize-none"
          />
          <Button type="submit" size="icon" disabled={send.isPending || !input.trim()} aria-label="Send">
            <Send className="size-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
