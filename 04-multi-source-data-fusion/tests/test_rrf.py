import pytest
from langchain_core.documents import Document
from core.rrf import reciprocal_rank_fusion

def test_rrf_overlapping_documents():
    # Setup mock documents
    doc_a = Document(page_content="Document A")
    doc_b = Document(page_content="Document B")
    doc_c = Document(page_content="Document C")
    
    # Vector results: A, B, C
    vector_results = [doc_a, doc_b, doc_c]
    # BM25 results: A, C, B
    bm25_results = [doc_a, doc_c, doc_b]
    
    # Doc A rank: 1 (vector), 1 (bm25) -> 1/61 + 1/61 = 0.03278
    # Doc B rank: 2 (vector), 3 (bm25) -> 1/62 + 1/63 = 0.01612 + 0.01587 = 0.03199
    # Doc C rank: 3 (vector), 2 (bm25) -> 1/63 + 1/62 = 0.01587 + 0.01612 = 0.03199
    
    fused = reciprocal_rank_fusion(vector_results, bm25_results, k=60)
    
    assert len(fused) == 3
    assert fused[0].page_content == "Document A"
    # B and C should have same score, order might depend on stability of sort
    assert {fused[1].page_content, fused[2].page_content} == {"Document B", "Document C"}

def test_rrf_rank_priority():
    doc_a = Document(page_content="Document A")
    doc_b = Document(page_content="Document B")
    doc_c = Document(page_content="Document C")
    
    # A is high in one, absent in other
    # B is moderate in both
    # C is high in both
    
    vector_results = [doc_a, doc_c, doc_b]
    bm25_results = [doc_c, doc_b]
    
    # Scores:
    # A: 1/(60+1) + 0 = 0.01639
    # B: 1/(60+3) + 1/(60+2) = 1/63 + 1/62 = 0.03199
    # C: 1/(60+2) + 1/(60+1) = 1/62 + 1/61 = 0.03252
    
    fused = reciprocal_rank_fusion(vector_results, bm25_results, k=60)
    
    assert fused[0].page_content == "Document C"
    assert fused[1].page_content == "Document B"
    assert fused[2].page_content == "Document A"

def test_rrf_empty_lists():
    assert reciprocal_rank_fusion([], []) == []
    
    doc_a = Document(page_content="Document A")
    fused = reciprocal_rank_fusion([doc_a], [])
    assert len(fused) == 1
    assert fused[0].page_content == "Document A"

def test_rrf_no_overlap():
    doc_a = Document(page_content="Document A")
    doc_b = Document(page_content="Document B")
    
    vector_results = [doc_a]
    bm25_results = [doc_b]
    
    fused = reciprocal_rank_fusion(vector_results, bm25_results, k=60)
    
    assert len(fused) == 2
    # Both have rank 1 in their respective lists
    assert {fused[0].page_content, fused[1].page_content} == {"Document A", "Document B"}
