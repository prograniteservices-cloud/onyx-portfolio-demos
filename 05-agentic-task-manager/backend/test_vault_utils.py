import os
import shutil
import pytest
from backend.vault_utils import save_to_vault, read_vault_category, VAULT_BASE_DIR

TEST_CATEGORY = "test_tasks"

@pytest.fixture(autouse=True)
def cleanup():
    # Setup: remove test category if it exists
    test_path = os.path.join(VAULT_BASE_DIR, TEST_CATEGORY)
    if os.path.exists(test_path):
        shutil.rmtree(test_path)
    yield
    # Teardown: remove test category after test
    if os.path.exists(test_path):
        shutil.rmtree(test_path)

def test_save_to_vault_creates_file():
    filename = "test_task_1"
    content = "# Test Task\nThis is a test."
    
    success = save_to_vault(TEST_CATEGORY, filename, content)
    
    assert success is True
    expected_path = os.path.join(VAULT_BASE_DIR, TEST_CATEGORY, f"{filename}.md")
    assert os.path.exists(expected_path)
    with open(expected_path, "r", encoding="utf-8") as f:
        assert f.read() == content

def test_read_vault_category():
    save_to_vault(TEST_CATEGORY, "task1", "Content 1")
    save_to_vault(TEST_CATEGORY, "task2", "Content 2")
    
    files = read_vault_category(TEST_CATEGORY)
    
    assert len(files) == 2
    
    filenames = [f["filename"] for f in files]
    assert "task1.md" in filenames
    assert "task2.md" in filenames
    
    contents = [f["content"] for f in files]
    assert "Content 1" in contents
    assert "Content 2" in contents

def test_path_traversal_protection_save():
    # Attempt to save outside the vault using category
    success = save_to_vault("../outside", "malicious", "content")
    assert success is False
    assert not os.path.exists(os.path.join(VAULT_BASE_DIR, "outside"))

    # Attempt to save outside the vault using filename
    success = save_to_vault(TEST_CATEGORY, "../../outside_file", "content")
    assert success is False
    assert not os.path.exists(os.path.join(VAULT_BASE_DIR, TEST_CATEGORY, "outside_file.md"))

def test_path_traversal_protection_read():
    # Attempt to read outside the vault
    files = read_vault_category("../vault") # basename makes it "vault", which is safe but might be empty or restricted
    # Actually, basename("../vault") is "vault". VAULT_BASE_DIR is ".../vault".
    # so category_path becomes ".../vault/vault".
    
    # Let's try something more obviously bad
    files = read_vault_category("../../etc")
    assert files == []
