from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
try:
    from backend.graph import get_graph
    from backend.tools import list_tasks
except ImportError:
    from graph import get_graph
    from tools import list_tasks
from langchain_core.messages import HumanMessage
import uvicorn

app = FastAPI(title="Onyx Task OS")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3005"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from langgraph.checkpoint.memory import MemorySaver

# Initialize graph with a simple memory saver for this session
# The vault handles the actual long-term data
memory = MemorySaver()
graph = get_graph(checkpointer=memory)

class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    thread_id: str = Field(..., min_length=1)

@app.get("/")
async def root():
    return {"message": "Onyx Task OS API is running"}

@app.get("/tasks")
async def tasks():
    try:
        return list_tasks()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/chat")
async def chat(request: ChatRequest):
    try:
        config = {"configurable": {"thread_id": request.thread_id}}
        input_state = {"messages": [HumanMessage(content=request.message)]}
        
        # Process with graph asynchronously
        result = await graph.ainvoke(input_state, config=config)
        
        # Get the last message from the result
        last_message = result["messages"][-1]
        
        return {"reply": last_message.content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
