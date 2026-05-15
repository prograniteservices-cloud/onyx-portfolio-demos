import * as fs from "fs";
import * as path from "path";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

// Simple Cosine Similarity Function
function cosineSimilarity(vecA: number[], vecB: number[]) {
  let dotProduct = 0.0;
  let normA = 0.0;
  let normB = 0.0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

let memoryVectors: any[] = [];

export async function getVectorStore() {
  if (memoryVectors.length > 0) return memoryVectors;

  const storePath = path.join(process.cwd(), "vector_store.json");
  if (!fs.existsSync(storePath)) {
    throw new Error("Vector store not found. Please run 'npm run ingest' first.");
  }

  memoryVectors = JSON.parse(fs.readFileSync(storePath, "utf-8"));
  return memoryVectors;
}

export async function retrieveContext(query: string, k: number = 2) {
  const store = await getVectorStore();
  
  const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-2",
  });
  
  const queryEmbeddingResponse = await embeddings.embedQuery(query);
  
  // Calculate similarities
  const scored = store.map((item: any) => ({
    ...item,
    score: cosineSimilarity(queryEmbeddingResponse, item.embedding)
  }));
  
  // Sort descending
  scored.sort((a: any, b: any) => b.score - a.score);
  
  return scored.slice(0, k);
}
