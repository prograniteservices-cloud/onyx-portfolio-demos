import os
import argparse
from generator import draft_article
from reviewer import review_and_edit

def run_workflow(topic: str, output_path: str = "output/blog_post.md"):
    """
    Sequentially drafts an article using RAG and then reviews it for bias/toxicity.
    """
    print("Starting Automated Content Creation Workflow...\n")
    
    # Step 1: Draft the article
    draft = draft_article(topic)
    
    if draft.startswith("Error"):
        print("Workflow aborted due to generation error.")
        return
        
    print("\n--- Draft Generation Complete ---\n")
    
    # Step 2: Review and Edit
    final_article = review_and_edit(draft)
    
    # Ensure output directory exists
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    # Step 3: Save output
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(final_article)
        
    print(f"\nWorkflow complete. Final article saved to {output_path}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Automated Content Creation Workflow")
    parser.add_argument("topic", type=str, help="The topic for the blog post.")
    args = parser.parse_args()
    
    if not os.environ.get("OPENAI_API_KEY"):
        print("Warning: OPENAI_API_KEY not found. LLM generation may fail.")
        
    run_workflow(args.topic)
