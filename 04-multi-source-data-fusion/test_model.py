import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv(".env.local")
api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")

def test_model():
    model_name = "gemini-2.5-flash" # The one in the code
    print(f"Testing model: {model_name}")
    try:
        llm = ChatGoogleGenerativeAI(model=model_name, google_api_key=api_key)
        res = llm.invoke("Hi")
        print(f"Success! Response: {res.content}")
    except Exception as e:
        print(f"Failed: {e}")

if __name__ == "__main__":
    test_model()
