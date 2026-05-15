import os
import glob
from dotenv import load_dotenv
from langchain_community.document_loaders import TextLoader, PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_chroma import Chroma
from rank_bm25 import BM25Okapi

# Load environment variables
load_dotenv(".env.local")

def load_data(data_dir="data"):
    """Load text and PDF files from the data directory."""
    documents = []
    # Text files
    for file_path in glob.glob(os.path.join(data_dir, "*.txt")):
        loader = TextLoader(file_path, encoding='utf-8')
        documents.extend(loader.load())
    # PDF files
    for file_path in glob.glob(os.path.join(data_dir, "*.pdf")):
        loader = PyPDFLoader(file_path)
        documents.extend(loader.load())
    return documents

def get_chunks(documents):
    """Split documents into chunks."""
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    return text_splitter.split_documents(documents)

def index_local_docs(data_dir="data", persist_dir="./chroma_db"):
    """Main function to load, chunk, and index documents."""
    documents = load_data(data_dir)
    if not documents:
        return None, None, []

    chunks = get_chunks(documents)
    
    # Vector Indexing (Chroma)
    embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-2")
    vector_db = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=persist_dir
    )
    
    # BM25 Indexing
    tokenized_chunks = [chunk.page_content.lower().split() for chunk in chunks]
    bm25_index = BM25Okapi(tokenized_chunks)
    
    return vector_db, bm25_index, chunks

if __name__ == "__main__":
    v_db, b_idx, chks = index_local_docs()
    if v_db:
        print(f"Successfully indexed {len(chks)} chunks.")
    else:
        print("Indexing failed or no documents found.")
