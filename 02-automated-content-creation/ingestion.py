import os
import glob
from dotenv import load_dotenv
from langchain_chroma import Chroma
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_core.documents import Document

load_dotenv()

def create_index(data_dir: str = "data", persist_dir: str = "chroma_db"):
    """
    Reads documents from the data directory and persists them into a local ChromaDB index using LangChain.
    """
    print(f"Loading documents from {data_dir}...")
    documents = []
    for filepath in glob.glob(os.path.join(data_dir, "*.txt")):
        with open(filepath, "r", encoding="utf-8") as f:
            text = f.read()
            documents.append(Document(page_content=text, metadata={"source": filepath}))
    
    print("Initializing Google Generative AI Embeddings...")
    embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-2")
    
    print("Building and persisting Chroma vector store...")
    vector_store = Chroma(
        persist_directory=persist_dir,
        embedding_function=embeddings,
        collection_name="content_creation_kb"
    )
    for doc in documents:
        vector_store.add_documents([doc])
    
    print(f"Index successfully persisted to {persist_dir}/")
    return vector_store

if __name__ == "__main__":
    if not os.environ.get("GEMINI_API_KEY"):
        print("Warning: GEMINI_API_KEY not found in environment.")
    create_index()
