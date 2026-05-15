import { retrieveContext } from "./src/lib/retriever";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function runTest() {
  console.log("Running Retriever Test...");
  const query = "What is your refund policy?";
  
  const results = await retrieveContext(query, 2);
  
  if (results.length === 0) {
    console.error("❌ Test Failed: No documents retrieved.");
    process.exit(1);
  }

  const sources = results.map((r: any) => r.metadata.source);
  console.log(`Retrieved Sources: ${sources.join(", ")}`);

  if (sources.includes("refund_policy.md")) {
    console.log("✅ Test Passed: Refund policy successfully retrieved for refund query.");
  } else {
    console.error("❌ Test Failed: Refund policy was NOT retrieved.");
    process.exit(1);
  }
}

runTest().catch(console.error);
