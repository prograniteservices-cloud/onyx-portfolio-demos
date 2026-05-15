import * as fs from "fs";
import * as path from "path";
import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import * as dotenv from "dotenv";

// Load from .env.local
dotenv.config({ path: ".env.local" });

const docsDir = path.join(process.cwd(), "docs");
const outputFile = path.join(process.cwd(), "vector_store.json");

async function run() {
  console.log("Reading documents...");
  const files = fs.readdirSync(docsDir).filter((f) => f.endsWith(".md"));
  
  const rawDocs: Document[] = [];
  for (const file of files) {
    const text = fs.readFileSync(path.join(docsDir, file), "utf-8");
    rawDocs.push(new Document({ pageContent: text, metadata: { source: file } }));
  }

  console.log("Splitting texts...");
  const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 50,
  });
  const splitDocs = await textSplitter.splitDocuments(rawDocs);

  console.log("Generating embeddings with Gemini...");
  const embeddings = new GoogleGenerativeAIEmbeddings({
    model: "gemini-embedding-2", // Use Gemini embedding model
  });

  const vectors: { pageContent: string; metadata: any; embedding: number[] }[] = [];
  
  for (const doc of splitDocs) {
    const [embedding] = await embeddings.embedDocuments([doc.pageContent]);
    vectors.push({
      pageContent: doc.pageContent,
      metadata: doc.metadata,
      embedding,
    });
  }

  console.log("Saving vectors to JSON...");
  fs.writeFileSync(outputFile, JSON.stringify(vectors, null, 2), "utf-8");
  console.log(`Ingestion complete. Saved ${vectors.length} vectors to ${outputFile}`);
}

run().catch(console.error);
