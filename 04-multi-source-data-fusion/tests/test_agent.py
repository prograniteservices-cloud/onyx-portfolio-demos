import os
import pytest
from core.agent import fetch_wikipedia_summary, analyze_topic
from langchain_core.documents import Document

def test_fetch_wikipedia_summary():
    """Test fetching a real summary from Wikipedia."""
    summary = fetch_wikipedia_summary("Python (programming language)")
    assert "Python" in summary
    assert len(summary) > 50

def test_fetch_wikipedia_summary_not_found():
    """Test handling of non-existent Wikipedia pages."""
    summary = fetch_wikipedia_summary("ThisPageDoesNotExist123456789")
    assert "Page not found" in summary or "Could not fetch" in summary

def test_analyze_topic_real():
    """
    Test the full analysis and fusion process.
    Note: This performs a real LLM call to gemini-2.5-flash.
    """
    # Create mock documents that would come from RRF
    docs = [
        Document(
            page_content="Python is widely used in data science and machine learning due to its simple syntax and powerful libraries.", 
            metadata={"source": "data/report1.pdf"}
        ),
        Document(
            page_content="The Multi-Source Data Fusion project aims to combine live API data with local PDF documents using hybrid search.", 
            metadata={"source": "data/notes.txt"}
        )
    ]
    query = "Python (programming language)"
    
    # Run the analysis
    report = analyze_topic(query, docs)
    
    # Basic assertions
    assert isinstance(report, str)
    assert len(report) > 50
    # Ensure it's not an error message
    assert "Could not fetch" not in report
    
    print(f"\n--- Generated Report ---\n{report}\n------------------------")
