import wikipedia
from core.agent import fetch_wikipedia_summary

def debug_wiki():
    query = "Python (programming language)"
    print(f"Querying: {query}")
    try:
        summary = wikipedia.summary(query, sentences=3)
        print(f"Direct summary length: {len(summary)}")
        print(f"Direct summary snippet: {summary[:100]}")
    except Exception as e:
        print(f"Direct summary failed: {type(e).__name__}: {e}")

    summary_wrapped = fetch_wikipedia_summary(query)
    print(f"Wrapped summary snippet: {summary_wrapped[:100]}")

if __name__ == "__main__":
    debug_wiki()
