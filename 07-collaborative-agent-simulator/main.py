import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid
from workflow import manager, executor, groupchat
import agents

app = FastAPI(title="Collaborative Agent Team Simulator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow frontend to connect
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SimulationRequest(BaseModel):
    prompt: str = "Write a Python script to calculate the Fibonacci sequence, then review it, fix any issues, and execute it to print the first 10 numbers."

@app.post("/api/simulate")
def run_simulation_api(req: SimulationRequest):
    # Ensure output directory exists
    os.makedirs("output", exist_ok=True)
    
    # Reset chat for a new simulation run
    groupchat.messages.clear()
    
    # Initiate chat
    executor.initiate_chat(
        manager,
        message=req.prompt,
        clear_history=True
    )
    
    # Save transcript
    run_id = str(uuid.uuid4())[:8]
    transcript_path = f"output/transcript_{run_id}.txt"
    with open(transcript_path, "w", encoding="utf-8") as f:
        for message in groupchat.messages:
            role = message.get("name", message.get("role", "Unknown"))
            content = message.get("content", "")
            f.write(f"--- {role} ---\n{content}\n\n")
    
    return {"status": "complete", "transcript_path": transcript_path, "messages": groupchat.messages}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
