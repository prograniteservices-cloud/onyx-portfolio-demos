import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const EVAL_PROMPT_TMPL = `
You are an objective AI evaluator. You are evaluating a customer support bot's answer based on the provided context.
Assess the "Groundedness" of the answer on a scale of 1 to 5.
1 = The answer completely ignores the context or hallucinates.
5 = The answer is entirely derived from and supported by the context.

Respond with ONLY a valid JSON object in this exact format:
{{
  "score": number,
  "reasoning": "string"
}}

Context:
{context}

Question:
{question}

Bot Answer:
{answer}
`;

export async function evaluateGroundedness(question: string, context: string, answer: string) {
  const llm = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    temperature: 0,
  });

  const prompt = PromptTemplate.fromTemplate(EVAL_PROMPT_TMPL);
  const chain = prompt.pipe(llm);

  try {
    const response = await chain.invoke({ context, question, answer });
    let content = (response.content as string).trim();
    
    // Clean up markdown block if present
    if (content.startsWith("\`\`\`json")) {
      content = content.replace("\`\`\`json", "").replace("\`\`\`", "").trim();
    } else if (content.startsWith("\`\`\`")) {
      content = content.replace("\`\`\`", "").replace("\`\`\`", "").trim();
    }

    const parsed = JSON.parse(content);
    return {
      score: parsed.score || 0,
      reasoning: parsed.reasoning || "Failed to parse reasoning",
    };
  } catch (error: any) {
    console.error("Evaluation failed:", error.message);
    return {
      score: 0,
      reasoning: "Error during evaluation: " + error.message,
    };
  }
}
