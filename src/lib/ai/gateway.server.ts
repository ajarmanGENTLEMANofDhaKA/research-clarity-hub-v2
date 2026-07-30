/**
 * AI service layer — the ONLY place the app talks to a model provider.
 *
 * Every AI capability in the product goes through `runStructured` / `runText`.
 * Swapping this transport (e.g. to external automation webhooks) is a
 * single-file change; no UI or server function needs to be touched.
 */

const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/responses";
const MODEL = "openai/gpt-5.6-sol";

export class AiGatewayError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "AiGatewayError";
    this.status = status;
  }
}

type JsonSchema = Record<string, unknown>;

type RunOptions = {
  instructions: string;
  input: string;
  schema?: { name: string; schema: JsonSchema };
};

async function callGateway({ instructions, input, schema }: RunOptions): Promise<string> {
  const apiKey = process.env.LOVABLE_API_KEY;
  if (!apiKey) throw new AiGatewayError("AI is not configured for this project.", 500);

  const body: Record<string, unknown> = {
    model: MODEL,
    instructions,
    input: [{ role: "user", content: input }],
  };

  if (schema) {
    body.text = {
      format: {
        type: "json_schema",
        name: schema.name,
        strict: true,
        schema: schema.schema,
      },
    };
  }

  const response = await fetch(GATEWAY_URL, {
    method: "POST",
    headers: {
      "Lovable-API-Key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    if (response.status === 429) {
      throw new AiGatewayError("Too many requests right now. Please try again in a moment.", 429);
    }
    if (response.status === 402) {
      throw new AiGatewayError(
        "The AI workspace is out of credits. Add credits to continue analyzing papers.",
        402,
      );
    }
    console.error("[ai-gateway] request failed", response.status, detail.slice(0, 500));
    throw new AiGatewayError("The AI service could not complete this request.", response.status);
  }

  const payload = (await response.json()) as {
    output?: Array<{ type: string; content?: Array<{ type: string; text?: string }> }>;
  };

  const text = (payload.output ?? [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content ?? [])
    .filter((part) => part.type === "output_text")
    .map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!text) throw new AiGatewayError("The AI service returned an empty response.", 502);
  return text;
}

export async function runText(options: { instructions: string; input: string }): Promise<string> {
  return callGateway(options);
}

export async function runStructured<T>(options: {
  instructions: string;
  input: string;
  schemaName: string;
  schema: JsonSchema;
}): Promise<T> {
  const raw = await callGateway({
    instructions: options.instructions,
    input: options.input,
    schema: { name: options.schemaName, schema: options.schema },
  });

  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new AiGatewayError("The AI service returned malformed data.", 502);
  }
}
