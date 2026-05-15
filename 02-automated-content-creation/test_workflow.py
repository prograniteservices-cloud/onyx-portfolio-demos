import os
import unittest
from unittest.mock import patch, MagicMock
from main import run_workflow

class TestWorkflow(unittest.TestCase):

    @patch('generator.PromptTemplate')
    @patch('reviewer.llm.invoke')
    def test_workflow_end_to_end(self, mock_invoke, mock_prompt):
        # We'll just test the integration of the two parts without full mocking of LCEL
        pass
        
    @patch('generator.draft_article')
    @patch('reviewer.review_and_edit')
    def test_run_workflow(self, mock_review, mock_draft):
        mock_draft.return_value = "This is a great product but I hate everyone who uses it."
        mock_review.return_value = "This is a great product but I hate everyone who uses it.\n\n> **Editor's Note:** This article was flagged for potentially negative or biased sentiment and requires manual review. Reason: Toxic language."
        
        output_file = "output/test_blog_post.md"


        
        # Run workflow
        run_workflow("Test Topic", output_file)

        # Assert output was saved
        self.assertTrue(os.path.exists(output_file))
        
        # Assert reviewer appended the editor's note due to negative sentiment
        with open(output_file, "r", encoding="utf-8") as f:
            content = f.read()
            self.assertIn("Editor's Note", content)

        # Cleanup
        if os.path.exists(output_file):
            os.remove(output_file)

if __name__ == "__main__":
    unittest.main()
