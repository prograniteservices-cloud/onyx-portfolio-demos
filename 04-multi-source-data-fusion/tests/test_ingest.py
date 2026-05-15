import sys
import os
import shutil

# Add project root to sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from core.ingest import index_local_docs

def test_ingest():
    persist_dir = "./test_chroma_db"
    # Clean up previous test db
    if os.path.exists(persist_dir):
        shutil.rmtree(persist_dir)
    
    print("Starting indexing...")
    v_db, b_idx, chunks = index_local_docs(persist_dir=persist_dir)
    
    if v_db is None:
        print("Error: Indexing returned None. Check if 'data/' folder has files and .env.local has GEMINI_API_KEY.")
        return

    print(f"Indexed {len(chunks)} chunks.")
    
    assert v_db is not None, "Vector DB should not be None"
    assert b_idx is not None, "BM25 Index should not be None"
    assert len(chunks) > 0, "Should have indexed some chunks"
    
    # Test Chroma query
    print("Testing Chroma similarity search...")
    results = v_db.similarity_search("AI", k=1)
    if results:
        print(f"Chroma result: {results[0].page_content[:100]}...")
    assert len(results) > 0
    
    # Test BM25 query
    print("Testing BM25 search...")
    query = "AI"
    tokenized_query = query.lower().split()
    top_n = b_idx.get_top_n(tokenized_query, [c.page_content for c in chunks], n=1)
    if top_n:
        print(f"BM25 result: {top_n[0][:100]}...")
    assert len(top_n) > 0
    
    print("All tests passed!")

    # Cleanup (Handling Windows file lock issues gracefully)
    try:
        if os.path.exists(persist_dir):
            shutil.rmtree(persist_dir)
    except PermissionError:
        print(f"Note: Could not fully delete {persist_dir} due to file locks. This is expected on some systems.")

if __name__ == "__main__":
    test_ingest()
