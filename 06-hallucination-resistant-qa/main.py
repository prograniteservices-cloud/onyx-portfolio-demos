from ingest import create_index
from guardrails_config import validate_input
from qa import generate_answer, faithfulness_check

import os
# Ensure an OpenAI API key is set for testing, or rely on the environment
# os.environ["OPENAI_API_KEY"] = "your-api-key"

def ask_question(query: str, index) -> str:
    # Step 1: Input Guardrails
    try:
        validate_input(query)
    except ValueError as e:
        return f"Input blocked: {e}"
        
    # Step 2: Retrieval & Generation
    try:
        answer, context = generate_answer(index, query)
    except Exception as e:
        return f"Error during generation: {e}"
        
    # Step 3: Faithfulness Check
    is_faithful = faithfulness_check(context, answer)
    
    if not is_faithful:
        return "I don't have enough information to answer this question accurately based on the provided context."
        
    return answer

if __name__ == "__main__":
    print("Initializing system...")
    index = create_index()
    
    while True:
        try:
            query = input("\nAsk a question (or 'quit' to exit): ")
            if query.lower() in ['quit', 'exit']:
                break
            
            response = ask_question(query, index)
            print("\nResponse:", response)
        except KeyboardInterrupt:
            break
