import os
import shutil
from fastapi import FastAPI, HTTPException, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ingest import create_index
from guardrails_config import validate_input
from qa import generate_answer, faithfulness_check

app = FastAPI(title="Hallucination-Resistant QA API")

# Allow CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize the index globally
print("Initializing index...")
try:
    index = create_index()
except Exception as e:
    print(f"Failed to initialize index: {e}")
    index = None

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...)):
    """Upload a document to the data directory and rebuild the knowledge base index."""
    try:
        # Ensure data directory exists
        os.makedirs("data", exist_ok=True)
        
        file_path = os.path.join("data", file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Rebuild the index with the new file
        global index
        index = create_index()
        
        return {"status": "success", "message": f"Successfully ingested {file.filename} into the knowledge base"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class QueryRequest(BaseModel):
    query: str

class QueryResponse(BaseModel):
    answer: str
    status: str

@app.post("/api/ask", response_model=QueryResponse)
def ask_question(request: QueryRequest):
    if not index:
        raise HTTPException(status_code=500, detail="Index not initialized")
    
    query = request.query
    
    # Step 1: Input Guardrails
    try:
        validate_input(query)
    except ValueError as e:
        return QueryResponse(answer=f"Input blocked: {e}", status="blocked")
        
    # Step 2: Retrieval & Generation
    try:
        answer, context = generate_answer(index, query)
    except Exception as e:
        return QueryResponse(answer=f"Error during generation: {e}", status="error")
        
    # Step 3: Faithfulness Check
    is_faithful = faithfulness_check(context, answer)
    
    if not is_faithful:
        return QueryResponse(
            answer="I don't have enough information to answer this question accurately based on the provided context.",
            status="unfaithful_fallback"
        )
        
    return QueryResponse(answer=answer, status="success")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
