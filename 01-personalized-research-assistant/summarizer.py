from langchain_core.messages import SystemMessage, HumanMessage
from utils import llm

SUMMARIZER_SYSTEM_PROMPT = """You are an expert report writer and summarizer.
Your task is to take the findings provided by the researcher and write a well-formatted Markdown report.
The report must include:
1. An Executive Summary.
2. Detailed Key Findings.
3. Citations or sources if provided in the findings.
Ensure the tone is professional and the Markdown formatting is clean.
"""

def summarizer_node(state: dict) -> dict:
    """
    LangGraph node for the Summarizer agent.
    Takes the researcher's findings and generates a final Markdown report.
    """
    query = state.get("query", "")
    findings = state.get("findings", "")
    
    messages = [
        SystemMessage(content=SUMMARIZER_SYSTEM_PROMPT),
        HumanMessage(content=f"Original Query: {query}\n\nResearcher Findings:\n{findings}\n\nPlease generate the final Markdown report.")
    ]
    
    response = llm.invoke(messages)
    
    return {"report": response.content}
