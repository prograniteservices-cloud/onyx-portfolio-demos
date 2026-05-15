import os
import shutil
import pytest
from backend.tools import save_task, save_preference, list_tasks
from backend.vault_utils import VAULT_BASE_DIR

@pytest.fixture(autouse=True)
def cleanup():
    # Setup: remove tasks and preferences categories if they exist
    for cat in ["tasks", "preferences"]:
        path = os.path.join(VAULT_BASE_DIR, cat)
        if os.path.exists(path):
            shutil.rmtree(path)
    yield
    # Teardown
    for cat in ["tasks", "preferences"]:
        path = os.path.join(VAULT_BASE_DIR, cat)
        if os.path.exists(path):
            shutil.rmtree(path)

def test_save_task():
    result = save_task("Buy Milk", "Get whole milk from the store.")
    assert "Saved" in result
    assert os.path.exists(os.path.join(VAULT_BASE_DIR, "tasks", "Buy Milk.md"))

def test_save_preference():
    result = save_preference("theme", "onyx")
    assert "Saved" in result
    assert os.path.exists(os.path.join(VAULT_BASE_DIR, "preferences", "user_profile.md"))

def test_list_tasks():
    save_task("Task 1", "Details 1")
    save_task("Task 2", "Details 2")
    
    tasks = list_tasks()
    # list_tasks uses read_vault_category("tasks")
    assert len(tasks) == 2
    titles = [t["filename"] for t in tasks]
    assert "Task 1.md" in titles
    assert "Task 2.md" in titles
