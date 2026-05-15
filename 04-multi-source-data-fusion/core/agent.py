import os
import wikipedia
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.documents import Document

# Load environment variables
load_dotenv(".env.local")

def fetch_wikipedia_summary(query: str) -> str:
    """
    Fetch a brief summary from Wikipedia for a given query.
    Returns a summary string or an error message.
    """
    try:
        # wikipedia.summary might raise DisambiguationError or PageError
        return wikipedia.summary(query, sentences=3)
    except wikipedia.exceptions.DisambiguationError as e:
        return f"Disambiguation error for '{query}': {e.options[:5]}"
    except wikipedia.exceptions.PageError:
        return f"Page not found for '{query}' on Wikipedia."
    except Exception as e:
        return f"Could not fetch Wikipedia summary for '{query}': {str(e)}"

def get_synthesis_chain(model_name: str = "gemini-2.5-flash"):
    """
    Define a LangChain-based synthesis chain using ChatGoogleGenerativeAI.
    """
    api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    
    llm = ChatGoogleGenerativeAI(
        model=model_name,
        google_api_key=api_key,
        temperature=0.2,
        max_tokens=None,
        timeout=None,
        max_retries=2,
    )
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an expert data analyst that fuses multiple information sources into a consolidated, coherent report."),
        ("user", """
Analyze and fuse these sources into a consolidated report.

Wikipedia Context:
{wikipedia_context}

Local Documents Context (Fused RRF results):
{local_context}

Consolidated Report:""")
    ])
    
    chain = prompt | llm | StrOutputParser()
    return chain

def analyze_topic(query: str, fused_documents: list[Document]) -> str:
    """
    Retrieves Wikipedia summary and synthesizes it with local fused results.
    
    Args:
        query: The search query/topic.
        fused_documents: List of Document objects from RRF.
        
    Returns:
        A consolidated fusion report string.
    """
    wikipedia_context = fetch_wikipedia_summary(query)
    
    # Format local documents into a string
    local_context_list = []
    for doc in fused_documents:
        source = doc.metadata.get('source', 'Unknown')
        content = doc.page_content
        local_context_list.append(f"Source: {source}\nContent: {content}")
    
    local_context = "\n\n".join(local_context_list)
    
    chain = get_synthesis_chain()
    report = chain.invoke({
        "wikipedia_context": wikipedia_context,
        "local_context": local_context
    })
    
    return report
