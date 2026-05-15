from langchain_core.messages import SystemMessage, HumanMessage
from utils import llm, search_web

RESEARCHER_SYSTEM_PROMPT = """You are an expert web researcher.
Your task is to search the web for the user's query and extract the most relevant and important information.
Gather facts, statistics, and key details.
"""

def researcher_node(state: dict) -> dict:
    """
    LangGraph node for the Researcher agent.
    Takes the state, performs a web search, analyzes the results, and returns findings.
    """
    query = state.get("query", "")
    
    # Perform web search
    search_results = search_web(query)
    
    # Format search results for the LLM
    formatted_results = "\n\n".join(
        [f"Title: {res.get('title')}\nURL: {res.get('url')}\nContent: {res.get('content')}" for res in search_results]
    )
    
    messages = [
        SystemMessage(content=RESEARCHER_SYSTEM_PROMPT),
        HumanMessage(content=f"Query: {query}\n\nSearch Results:\n{formatted_results}\n\nSynthesize these search results into comprehensive findings.")
    ]
    
    response = llm.invoke(messages)
    
    return {"findings": response.content}
