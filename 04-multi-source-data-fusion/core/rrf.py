from typing import List
from langchain_core.documents import Document

def reciprocal_rank_fusion(vector_results: List[Document], bm25_results: List[Document], k: int = 60) -> List[Document]:
    """
    Reciprocal Rank Fusion (RRF) algorithm to combine two lists of ranked documents.
    
    Formula: score = sum(1 / (k + rank)) for each document.
    
    Args:
        vector_results: List of documents from vector search.
        bm25_results: List of documents from BM25 search.
        k: Smoothing constant (default 60).
        
    Returns:
        List of documents fused and re-ranked based on their RRF scores.
    """
    rrf_scores = {}
    
    # Helper to identify document uniquely
    # In some cases metadata might contain 'source' or 'id'
    # For this implementation, we use page_content as the key.
    def get_doc_id(doc: Document) -> str:
        return doc.page_content

    # Process vector results
    for rank, doc in enumerate(vector_results, start=1):
        doc_id = get_doc_id(doc)
        if doc_id not in rrf_scores:
            rrf_scores[doc_id] = {"score": 0.0, "doc": doc}
        rrf_scores[doc_id]["score"] += 1.0 / (k + rank)
        
    # Process BM25 results
    for rank, doc in enumerate(bm25_results, start=1):
        doc_id = get_doc_id(doc)
        if doc_id not in rrf_scores:
            rrf_scores[doc_id] = {"score": 0.0, "doc": doc}
        rrf_scores[doc_id]["score"] += 1.0 / (k + rank)
        
    # Sort documents by score in descending order
    fused_results = sorted(rrf_scores.values(), key=lambda x: x["score"], reverse=True)
    
    # Return list of Document objects
    return [item["doc"] for item in fused_results]
