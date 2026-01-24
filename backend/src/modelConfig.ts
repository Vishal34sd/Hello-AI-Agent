import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { loadEnv } from "./env";

export type Provider = "gemini";

export function createChatModel(): { provider: Provider; model: any } {
  loadEnv();

  const hasGemini = !!process.env.GOOGLE_API_KEY;

  const base = { temperature: 0 as const };

  if (!hasGemini) {
    throw new Error("GOOGLE_API_KEY is missing");
  }

  return {
    provider: "gemini",
    model: new ChatGoogleGenerativeAI({
      ...base,
      model: "gemini-2.0-flash-lite",
      
    }),
  };
}
