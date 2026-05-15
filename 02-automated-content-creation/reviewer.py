import os
import json
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv

load_dotenv()

# Initialize Gemini LLM for judging
llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0)

REVIEWER_PROMPT = """
You are an expert editor and bias reviewer.
Analyze the following blog post draft for any toxic language, strong negative sentiment, or unfair bias.
Return a JSON object strictly in this format, with no markdown formatting or other text:
{{
  "is_flagged": boolean,
  "reason": "string explaining the issue or 'Passes basic checks.'"
}}

Draft to review:
{draft}
"""

def check_bias_toxicity(text: str) -> dict:
    """
    Uses Gemini as a judge to score text for toxic/negative sentiment.
    """
    try:
        # Prompt the LLM
        response = llm.invoke(REVIEWER_PROMPT.format(draft=text))
        content = response.content.strip()
        
        # Clean up markdown code blocks if present
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].split("```")[0].strip()
            
        result = json.loads(content)
        return {
            "is_flagged": result.get("is_flagged", False),
            "reason": result.get("reason", "No reason provided.")
        }
    except Exception as e:
        print(f"Error during bias check via LLM: {type(e).__name__}: {e}")
        return {"is_flagged": False, "reason": f"Error during parsing: {str(e)}"}

def review_and_edit(draft: str) -> str:
    """
    Reviews the draft. If flagged, simulates an editing step.
    """
    print("Reviewing draft for bias/toxicity using LLM-as-a-judge...")
    evaluation = check_bias_toxicity(draft)
    
    if evaluation["is_flagged"]:
        print(f"Draft flagged! Reason: {evaluation['reason']}")
        return draft + f"\n\n> **Editor's Note:** This article was flagged for potentially negative or biased sentiment and requires manual review. Reason: {evaluation['reason']}"
    else:
        print("Draft passed the review.")
        return draft
