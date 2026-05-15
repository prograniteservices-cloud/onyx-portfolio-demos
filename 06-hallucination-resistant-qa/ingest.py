import os
from dotenv import load_dotenv
from llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings
from llama_index.embeddings.gemini import GeminiEmbedding
from llama_index.llms.gemini import Gemini

# Load local env variables for live/advanced mode.
load_dotenv()
load_dotenv(".env.local")
if "GEMINI_API_KEY" in os.environ:
    os.environ["GOOGLE_API_KEY"] = os.environ["GEMINI_API_KEY"]

# Configure Settings to use Gemini globally
import google.generativeai as genai
api_key = os.environ.get("GEMINI_API_KEY_AIZA") or os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
genai.configure(api_key=api_key)
Settings.llm = Gemini(model="models/gemini-2.5-flash", api_key=api_key)
Settings.embed_model = GeminiEmbedding(model_name="models/gemini-embedding-2", api_key=api_key)

def create_index(data_dir="data"):
    # Load documents from the data directory
    documents = SimpleDirectoryReader(data_dir).load_data()
    
    # Create the Vector Store Index
    index = VectorStoreIndex.from_documents(documents)
    
    # Optional: Persist the index for later use
    index.storage_context.persist(persist_dir="./storage")
    
    return index

if __name__ == "__main__":
    print("Ingesting data and creating index using Gemini Embeddings...")
    index = create_index()
    print("Index created successfully!")
