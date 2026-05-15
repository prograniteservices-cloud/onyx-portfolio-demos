import os
from typing import List, Dict, Any
from tavily import TavilyClient
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv

load_dotenv()

# Initialize LLM Client
llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0)

# Initialize Tavily Client
try:
    tavily_client = TavilyClient(api_key=os.environ.get("TAVILY_API_KEY"))
except Exception as e:
    tavily_client = None
    print(f"Warning: TavilyClient could not be initialized. {e}")

def search_web(query: str) -> List[Dict[str, Any]]:
    """
    Searches the web using the Tavily API and returns a list of results.
    """
    if not tavily_client:
        return [{"title": "Error", "content": "Tavily API key not found or client not initialized."}]
    
    try:
        response = tavily_client.search(query=query)
        return response.get("results", [])
    except Exception as e:
        print(f"Error during web search: {e}")
        return [{"title": "Error", "content": str(e)}]
