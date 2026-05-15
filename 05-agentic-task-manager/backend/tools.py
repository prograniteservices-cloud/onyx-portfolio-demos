try:
    from backend.vault_utils import save_to_vault, read_vault_category
except ImportError:
    from vault_utils import save_to_vault, read_vault_category

def save_task(title: str, details: str) -> str:
    """
    Saves a task to the vault.
    
    Args:
        title: The title of the task (used as filename).
        details: The markdown content of the task.
    """
    save_to_vault("tasks", title, details)
    return f"Saved task '{title}' to vault/tasks/{title}.md"

def save_preference(key: str, value: str) -> str:
    """
    Saves a user preference to the vault.
    
    Args:
        key: The preference key.
        value: The preference value.
    """
    # Simple implementation: saves key-value pair to user_profile.md
    # Note: Currently overwrites. If needed, this could be updated to append or update YAML frontmatter.
    content = f"# User Profile\n\n{key}: {value}"
    save_to_vault("preferences", "user_profile", content)
    return f"Saved preference '{key}' to vault/preferences/user_profile.md"

def list_tasks() -> list:
    """
    Lists all tasks currently in the vault.
    """
    return read_vault_category("tasks")

# Export the tools
tools = [save_task, save_preference, list_tasks]
