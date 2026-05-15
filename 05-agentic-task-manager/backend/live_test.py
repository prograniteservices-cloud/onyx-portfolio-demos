import asyncio
import os
from dotenv import load_dotenv
from graph import get_graph
from langchain_core.messages import HumanMessage

from memory import get_async_storage

# Load environment
load_dotenv()

async def live_test():
    print("--- Starting Live Onyx Agent Test ---")
    print(f"Model: {os.getenv('LLM_MODEL')}")
    
    # Initialize Async Checkpointer
    async with await get_async_storage() as checkpointer:
        # Initialize Graph
        graph = get_graph(checkpointer=checkpointer)
        
        # Send a request to save a task
        config = {"configurable": {"thread_id": "live_test_1"}}
        input_state = {"messages": [HumanMessage(content="Schedule a systems audit for tomorrow at 2pm")]}
        
        print("\nUser: Schedule a systems audit for tomorrow at 2pm")
        print("Agent thinking...")
        
        try:
            async for event in graph.astream(input_state, config=config):
                for node_name, value in event.items():
                    if "messages" in value:
                        last_msg = value["messages"][-1]
                        if hasattr(last_msg, "content") and last_msg.content:
                            print(f"\n[{node_name}] Assistant: {last_msg.content}")
            
            print("\n--- Checking Vault ---")
            vault_path = os.path.join(os.path.dirname(__file__), "..", "vault", "tasks")
            if os.path.exists(vault_path):
                vault_tasks = os.listdir(vault_path)
                if vault_tasks:
                    print(f"Success! Tasks found in vault: {vault_tasks}")
                else:
                    print("Warning: No tasks found in vault.")
            else:
                print(f"Warning: Vault path not found: {vault_path}")
                
        except Exception as e:
            print(f"\nError during live test: {e}")

if __name__ == "__main__":
    asyncio.run(live_test())
