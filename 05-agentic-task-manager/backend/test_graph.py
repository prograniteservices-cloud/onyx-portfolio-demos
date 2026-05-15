import pytest
from unittest.mock import MagicMock, patch
from backend.graph import get_graph
from langgraph.graph.state import CompiledStateGraph
from langgraph.checkpoint.memory import MemorySaver
from langchain_core.messages import AIMessage, HumanMessage

@patch("backend.graph.get_storage")
@patch("backend.graph.ChatGoogleGenerativeAI")
def test_graph_compilation(mock_llm, mock_get_storage):
    """Test that the graph compiles correctly."""
    # Setup mocks
    mock_llm.return_value = MagicMock()
    mock_get_storage.return_value = MemorySaver()
    
    graph = get_graph()
    assert isinstance(graph, CompiledStateGraph)

@patch("backend.graph.get_storage")
@patch("backend.graph.ChatGoogleGenerativeAI")
def test_graph_structure(mock_llm, mock_get_storage):
    """Test that the graph has the required nodes."""
    # Setup mocks
    mock_llm.return_value = MagicMock()
    mock_get_storage.return_value = MemorySaver()
    
    graph = get_graph()
    # Accessing the underlying graph structure to check nodes
    node_names = set(graph.get_graph().nodes.keys())
    assert "manager" in node_names
    assert "tools" in node_names
    assert "__start__" in node_names

@patch("backend.graph.get_storage")
@patch("backend.graph.ChatGoogleGenerativeAI")
def test_graph_behavior_tool_call(mock_llm_class, mock_get_storage):
    """Test that an AIMessage with tool_calls triggers the tools node via tools_condition."""
    # Setup mocks
    mock_get_storage.return_value = MemorySaver()
    mock_llm = mock_llm_class.return_value
    mock_llm.bind_tools.return_value = mock_llm
    
    # Mock LLM to return a tool call
    tool_call = {
        "name": "get_vault_content",
        "args": {"path": "test.txt"},
        "id": "call_123"
    }
    mock_llm.invoke.return_value = AIMessage(content="", tool_calls=[tool_call])
    
    graph = get_graph()
    
    # Initial state
    inputs = {"messages": [HumanMessage(content="Check the vault")]}
    config = {"configurable": {"thread_id": "test_thread"}}
    
    # Run the graph until it hits a breakpoint or finishes
    # We expect it to run 'manager' then 'tools' (if we had tools mocked correctly)
    # But since we want to verify it *triggers* tools, we check the next step
    
    state = graph.get_state(config)
    # state.values might be {} or None depending on the version and storage
    
    # Execute one step
    for event in graph.stream(inputs, config, stream_mode="updates"):
        if "manager" in event:
            # After manager, the tools_condition should decide where to go
            break
            
    snapshot = graph.get_state(config)
    assert "messages" in snapshot.values
    last_message = snapshot.values["messages"][-1]
    assert isinstance(last_message, AIMessage)
    assert len(last_message.tool_calls) > 0
    
    # In LangGraph, we can check snapshot.next to see the next node
    assert snapshot.next == ("tools",)
