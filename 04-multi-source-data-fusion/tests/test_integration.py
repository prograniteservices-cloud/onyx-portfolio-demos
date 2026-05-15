import os
import sys
import pytest
from fastapi.testclient import TestClient

# Add project root to sys.path to allow importing api and core
project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if project_root not in sys.path:
    sys.path.append(project_root)

from api.main import app

client = TestClient(app)

def test_analyze_endpoint():
    """
    Test the /analyze endpoint with a query that should trigger
    both local context (TechNova) and external context (Wikipedia).
    """
    # Using 'Gemini AI' to ensure Wikipedia has a result
    # while still matching the 'Gemini-2.5-Flash' in our local docs.
    query = "Gemini AI"
    
    # We use the context manager to ensure startup/shutdown events run
    with TestClient(app) as client:
        response = client.post("/analyze", json={"query": query})
        
        assert response.status_code == 200
        data = response.json()
        
        assert "query" in data
        assert data["query"] == query
        assert "report" in data
        
        report = data["report"]
        print(f"\nGenerated Report:\n{report}")
        
        # Verify internal data influence
        assert "TechNova" in report or "15%" in report
        
        # Verify Wikipedia/External influence
        # The Synthesis Agent fuses Wikipedia context.
        # Wikipedia summary for Gemini AI should contain references to Google or AI.
        assert "Google" in report or "intelligence" in report.lower() or "language model" in report.lower()
        
        # Verify it's a substantive report
        assert len(report) > 200

if __name__ == "__main__":
    pytest.main([__file__])
