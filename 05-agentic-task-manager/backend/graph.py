import os
from typing import Annotated, TypedDict
from langgraph.graph import StateGraph, START
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode, tools_condition
from langchain_google_genai import ChatGoogleGenerativeAI
try:
    from backend.tools import tools
    from backend.memory import get_storage
except ImportError:
    from tools import tools
    from memory import get_storage
from langchain_core.messages import SystemMessage, BaseMessage

class State(TypedDict):
    """The state of the graph."""
    messages: Annotated[list[BaseMessage], add_messages]

def get_graph(checkpointer=None):
    """
    Creates and compiles the LangGraph agent.
    """
    model_name = os.getenv("LLM_MODEL", "gemini-1.5-flash")
    llm = ChatGoogleGenerativeAI(model=model_name)
    llm_with_tools = llm.bind_tools(tools)
    
    system_prompt = (
        "You are an Onyx AI Systems Specialist. Your tone is editorial, professional, and precise. "
        "You focus on turning messy operational inputs into useful task management systems. "
        "Avoid fluff. Be quietly technical and highly functional."
    )
    
    def manager(state: State):
        # We prepend the system prompt to the messages list
        # In a more complex setup, we might handle this differently to avoid repetition
        messages = [SystemMessage(content=system_prompt)] + state["messages"]
        response = llm_with_tools.invoke(messages)
        return {"messages": [response]}
    
    workflow = StateGraph(State)
    workflow.add_node("manager", manager)
    workflow.add_node("tools", ToolNode(tools))
    
    workflow.add_edge(START, "manager")
    workflow.add_conditional_edges("manager", tools_condition)
    workflow.add_edge("tools", "manager")
    
    if checkpointer is None:
        checkpointer = get_storage()
    return workflow.compile(checkpointer=checkpointer)
