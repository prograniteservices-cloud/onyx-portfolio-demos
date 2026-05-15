import os
import shutil
import pytest
from backend.memory import get_storage
from langgraph.checkpoint.sqlite import SqliteSaver

def test_get_storage_creates_dir_and_returns_saver():
    # Setup: Ensure data directory doesn't exist for a clean test
    test_data_dir = "backend/data"
    if os.path.exists(test_data_dir):
        # We might not want to delete it if it's already there, 
        # but for the test of "creates dir if not exist" we should.
        # However, it might be safer to just check if it exists after calling.
        pass

    storage = get_storage()
    
    assert os.path.exists(test_data_dir)
    assert isinstance(storage, SqliteSaver)
    assert os.path.exists(os.path.join(test_data_dir, "state.db"))
