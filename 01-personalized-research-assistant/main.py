import argparse
from typing import TypedDict
from langgraph.graph import StateGraph, END
from researcher import researcher_node
from summarizer import summarizer_node

# Define the State schema
class GraphState(TypedDict):
    query: str
    findings: str
    report: str

def build_graph():
    # Initialize the StateGraph
    workflow = StateGraph(GraphState)
    
    # Add nodes
    workflow.add_node("researcher", researcher_node)
    workflow.add_node("summarizer", summarizer_node)
    
    # Define edges
    workflow.set_entry_point("researcher")
    workflow.add_edge("researcher", "summarizer")
    workflow.add_edge("summarizer", END)
    
    # Compile the graph
    app = workflow.compile()
    return app

def main():
    parser = argparse.ArgumentParser(description="Personalized Research Assistant Agent")
    parser.add_argument("query", type=str, help="The research query to execute.")
    args = parser.parse_args()
    
    app = build_graph()
    
    print(f"Starting research on: '{args.query}'...\n")
    
    # Execute the graph
    result = app.invoke({"query": args.query})
    
    report_content = result.get("report", "")
    
    # Write the result to report.md
    with open("report.md", "w", encoding="utf-8") as f:
        f.write(report_content)
        
    print("Research complete. Report saved to 'report.md'.")

if __name__ == "__main__":
    main()
