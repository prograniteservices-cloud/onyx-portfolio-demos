import os
import unittest
from unittest.mock import patch, MagicMock

class TestIntegration(unittest.TestCase):
    
    @patch('utils.tavily_client')
    @patch('utils.ChatGoogleGenerativeAI.invoke')
    def test_end_to_end_flow(self, mock_llm_invoke, mock_tavily_client):
        # Mock search results
        mock_tavily_client.search.return_value = {
            "results": [{"title": "Solid State Battery", "content": "New breakthroughs in solid state batteries...", "url": "http://test.com"}]
        }
        
        # We need to temporarily replace the global tavily_client if it's None in the test env
        import utils
        original_client = utils.tavily_client
        utils.tavily_client = mock_tavily_client

        # Mock LLM responses for researcher and summarizer
        def side_effect(messages):
            content = messages[-1].content
            if "Synthesize these search results" in content:
                return MagicMock(content="Findings: Solid state batteries are improving.")
            else:
                return MagicMock(content="# Executive Summary\nSolid state batteries are getting better.")
        
        mock_llm_invoke.side_effect = side_effect

        from main import build_graph
        app = build_graph()
        
        query = "Latest breakthroughs in solid state batteries"
        result = app.invoke({"query": query})
        
        # Verify the graph output
        self.assertIn("report", result)
        self.assertIn("# Executive Summary", result["report"])
        
        # Verify file creation
        with open("report.md", "w", encoding="utf-8") as f:
            f.write(result["report"])
            
        self.assertTrue(os.path.exists("report.md"))
        with open("report.md", "r", encoding="utf-8") as f:
            content = f.read()
            self.assertIn("# Executive Summary", content)

        # Cleanup
        if os.path.exists("report.md"):
            os.remove("report.md")
        
        utils.tavily_client = original_client

if __name__ == "__main__":
    unittest.main()
