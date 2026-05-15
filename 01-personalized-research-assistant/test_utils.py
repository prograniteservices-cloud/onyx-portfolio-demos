import unittest
from unittest.mock import patch, MagicMock
from utils import search_web, llm

class TestUtils(unittest.TestCase):

    @patch('utils.tavily_client')
    def test_search_web(self, mock_tavily_client):
        # Mock the search response
        mock_response = {
            "results": [
                {"title": "Test Title", "content": "Test content", "url": "http://test.com"}
            ]
        }
        mock_tavily_client.search.return_value = mock_response
        
        # We need to temporarily replace the global tavily_client if it's None in the test env
        import utils
        original_client = utils.tavily_client
        utils.tavily_client = mock_tavily_client

        results = search_web("test query")
        
        self.assertIsInstance(results, list)
        self.assertGreater(len(results), 0)
        self.assertEqual(results[0]["title"], "Test Title")
        
        # Restore
        utils.tavily_client = original_client

    @patch('utils.ChatGoogleGenerativeAI.invoke')
    def test_llm_ping(self, mock_invoke):
        # Mock the LLM response
        mock_invoke.return_value = MagicMock(content="pong")
        
        response = llm.invoke("ping")
        self.assertEqual(response.content, "pong")

if __name__ == '__main__':
    unittest.main()
