import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { retrieveContext } from "./retriever";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const QA_PROMPT_TMPL = `
You are a helpful customer support agent.
Answer the customer's question STRICTLY using the provided context. 
If the answer is not contained in the context, say "I don't have enough information to answer that."

Context:
{context}

Question: {question}

Answer:
`;

export async function askQuestion(question: string) {
  // 1. Retrieve context
  const docs = await retrieveContext(question, 2);
  const contextText = docs.map(d => d.pageContent).join("\n\n");

  // 2. Invoke LLM
  const llm = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    temperature: 0,
  });

  const prompt = PromptTemplate.fromTemplate(QA_PROMPT_TMPL);
  const chain = prompt.pipe(llm);

  const response = await chain.invoke({ context: contextText, question });
  
  return {
    answer: response.content as string,
    context: contextText,
  };
}
