import os
from dotenv import load_dotenv
from langchain_chroma import Chroma
from langchain_google_genai import GoogleGenerativeAIEmbeddings, ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate

load_dotenv()

# Define the Prompt Template for drafting the article
BLOG_PROMPT_TMPL = """
You are an expert content marketer and SEO specialist.
Using the provided context information, write a comprehensive, engaging, and SEO-friendly blog article on the topic requested.
Include a catchy title, introduction, body paragraphs with headers, and a conclusion.

Context information is below.
---------------------
{context}
---------------------
Topic: {input}
Draft the article in Markdown format:
"""

def draft_article(topic: str) -> str:
    """
    Executes retrieval and LLM generation to draft an article.
    """
    print(f"Drafting article on topic: '{topic}'...")
    try:
        embeddings = GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-2")
        vector_store = Chroma(
            persist_directory="chroma_db", 
            embedding_function=embeddings,
            collection_name="content_creation_kb"
        )
        
        retriever = vector_store.as_retriever(search_kwargs={"k": 2})
        llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0.7)
        
        prompt = PromptTemplate.from_template(BLOG_PROMPT_TMPL)
        
        # Simple LCEL approach
        context_docs = retriever.invoke(topic)
        context_str = "\n".join([doc.page_content for doc in context_docs])
        
        chain = prompt | llm
        response = chain.invoke({"context": context_str, "input": topic})
        return response.content
    except Exception as e:
        print(f"Error during generation: {e}")
        return f"Error generating article: {e}"
