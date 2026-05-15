import os
from dotenv import load_dotenv
from llama_index.core import VectorStoreIndex, Settings
from typing import Tuple
from llama_index.llms.gemini import Gemini

# Load local env variables for live/advanced mode.
load_dotenv()
load_dotenv(".env.local")
if "GEMINI_API_KEY" in os.environ:
    os.environ["GOOGLE_API_KEY"] = os.environ["GEMINI_API_KEY"]

# Ensure Settings are configured here as well in case qa.py is run independently
import google.generativeai as genai
from llama_index.embeddings.gemini import GeminiEmbedding
api_key = os.environ.get("GEMINI_API_KEY_AIZA") or os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
genai.configure(api_key=api_key)
Settings.llm = Gemini(model="models/gemini-2.5-flash", api_key=api_key)
Settings.embed_model = GeminiEmbedding(model_name="models/gemini-embedding-2", api_key=api_key)

def generate_answer(index: VectorStoreIndex, query: str) -> Tuple[str, str]:
    """
    Retrieves context from the index and generates an answer using Gemini.
    Returns a tuple of (generated_answer, retrieved_context).
    """
    # Create query engine
    query_engine = index.as_query_engine()
    response = query_engine.query(query)
    
    # Extract the context that was used to generate the answer
    retrieved_context = "\n\n".join([node.node.get_content() for node in response.source_nodes])
    
    return str(response), retrieved_context

def faithfulness_check(context: str, answer: str) -> bool:
    """
    LLM-as-a-judge: checks if the generated answer is completely supported by the context using Gemini.
    Returns True if faithful, False otherwise.
    """
    prompt = f"""
    You are an evaluator determining if an answer is faithful to the provided context.
    
    Context:
    {context}
    
    Answer:
    {answer}
    
    Is the answer completely supported by the context? Output ONLY "True" or "False".
    """
    
    # Use the global LLM configured in Settings
    response = Settings.llm.complete(prompt)
    result = str(response).strip().lower()
    return "true" in result

if __name__ == "__main__":
    from ingest import create_index
    print("Creating index for testing...")
    index = create_index()
    
    test_query = "How many days of vacation do I get?"
    print(f"\nQuery: {test_query}")
    answer, context = generate_answer(index, test_query)
    print(f"Answer: {answer}")
    
    is_faithful = faithfulness_check(context, answer)
    print(f"Faithfulness Check Passed: {is_faithful}")
