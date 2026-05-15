import os
import sys
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

# Add project root to sys.path to allow importing core
project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if project_root not in sys.path:
    sys.path.append(project_root)

from core.ingest import index_local_docs
from core.rrf import reciprocal_rank_fusion
from core.agent import analyze_topic

app = FastAPI(title="Multi-Source Data Fusion Analyzer")

class QueryRequest(BaseModel):
    query: str

# Global variables for the indices
vector_db = None
bm25_index = None
chunks = None

@app.on_event("startup")
async def startup_event():
    global vector_db, bm25_index, chunks
    data_dir = os.path.join(project_root, "data")
    persist_dir = os.path.join(project_root, "chroma_db")
    
    print(f"Indexing local documents from {data_dir}...")
    vector_db, bm25_index, chunks = index_local_docs(
        data_dir=data_dir,
        persist_dir=persist_dir
    )
    if not vector_db:
        print("Warning: No documents indexed.")
    else:
        print(f"Successfully indexed {len(chunks)} chunks.")

@app.post("/analyze")
async def analyze(request: QueryRequest):
    if not vector_db or not bm25_index:
        raise HTTPException(status_code=503, detail="Search indices not initialized.")
    
    query = request.query
    
    try:
        # 1. Retrieve local context via RRF
        # Vector Search
        vector_results = vector_db.similarity_search(query, k=5)
        
        # BM25 Search
        tokenized_query = query.lower().split()
        # get_top_n returns elements from the provided 'chunks' list
        bm25_results = bm25_index.get_top_n(tokenized_query, chunks, n=5)
        
        # RRF Fusion
        fused_docs = reciprocal_rank_fusion(vector_results, bm25_results)
        
        # 2. Run Synthesis Agent (includes Wikipedia fetch)
        report = analyze_topic(query, fused_docs)
        return {"query": query, "report": report}
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
