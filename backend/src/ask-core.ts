import { createChatModel } from "./modelConfig";
import { AskResult, askResultSchema } from "./schema";

export async function askStructured(query: string): Promise<AskResult> {
  const { model } = createChatModel();

  const system =
    "You are a concise assistant. Return only the requested JSON.";

  const user = `
Summarize for a beginner:
"${query}"

Return fields:
- summary (short paragraph)
- confidence (0..1)
`;

  const structured = model.withStructuredOutput(askResultSchema);

  const result = await structured.invoke([
    {
      role: "system",
      content: system,
    },
    {
      role: "user",
      content: user,
    },
  ]);

  return result;
}
