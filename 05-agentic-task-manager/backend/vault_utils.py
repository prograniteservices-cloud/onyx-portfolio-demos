import os
from typing import List, Dict, Any

# Define the base directory for the vault relative to this file
# This assumes vault_utils.py is in the 'backend' directory and 'vault' is in the project root.
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VAULT_BASE_DIR = os.path.join(BASE_DIR, "vault")

def save_to_vault(category: str, filename: str, content: str) -> bool:
    """
    Saves markdown content to vault/{category}/{filename}.md.
    Ensures the directory exists and protects against path traversal.

    Args:
        category: The subfolder in the vault (e.g., 'tasks', 'preferences').
        filename: The name of the file (without extension).
        content: The markdown content to save.

    Returns:
        bool: True if the file was saved successfully, False otherwise.
    """
    try:
        # Sanitize category and filename to prevent path traversal
        # We use os.path.basename to identify the intended name and reject if path components are present
        safe_category = os.path.basename(category)
        safe_filename = os.path.basename(filename)
        
        # Check if the original strings had path components that were stripped by basename
        # This indicates an attempt to traverse or use subdirectories where not expected
        if safe_category != category or safe_filename != filename:
             raise ValueError(f"Path components or traversal attempts are not allowed: {category}/{filename}")
        
        if not safe_category or safe_category in ('.', '..'):
             raise ValueError(f"Invalid category name: {category}")
        
        if not safe_filename or safe_filename in ('.', '..'):
             raise ValueError(f"Invalid filename: {filename}")

        category_path = os.path.join(VAULT_BASE_DIR, safe_category)
        
        # Ensure the directory exists
        os.makedirs(category_path, exist_ok=True)
        
        full_filename = safe_filename
        if not full_filename.endswith(".md"):
            full_filename += ".md"
            
        file_path = os.path.join(category_path, full_filename)
        
        # Verify that the final path is still within VAULT_BASE_DIR as a secondary defense
        abs_file_path = os.path.abspath(file_path)
        abs_vault_dir = os.path.abspath(VAULT_BASE_DIR)
        if not abs_file_path.startswith(abs_vault_dir):
             raise ValueError(f"Path traversal attempt detected: {file_path}")

        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        return True
    except (OSError, ValueError) as e:
        print(f"Error saving to vault: {e}")
        return False

def read_vault_category(category: str) -> List[Dict[str, str]]:
    """
    Returns a list of all markdown files in the category with their contents.

    Args:
        category: The subfolder in the vault to read.

    Returns:
        List[Dict[str, str]]: A list of dictionaries containing filename and content.
    """
    try:
        # Sanitize category
        safe_category = os.path.basename(category)
        if safe_category != category:
             raise ValueError(f"Path components or traversal attempts are not allowed in category: {category}")

        if not safe_category or safe_category in ('.', '..'):
             raise ValueError(f"Invalid category name: {category}")

        category_path = os.path.join(VAULT_BASE_DIR, safe_category)
        
        # Verify that the final path is still within VAULT_BASE_DIR
        abs_category_path = os.path.abspath(category_path)
        abs_vault_dir = os.path.abspath(VAULT_BASE_DIR)
        if not abs_category_path.startswith(abs_vault_dir):
             raise ValueError(f"Path traversal attempt detected: {category_path}")

        if not os.path.exists(category_path):
            return []
        
        results = []
        for filename in os.listdir(category_path):
            if filename.endswith(".md"):
                file_path = os.path.join(category_path, filename)
                try:
                    with open(file_path, "r", encoding="utf-8") as f:
                        content = f.read()
                        results.append({
                            "filename": filename,
                            "content": content
                        })
                except OSError as e:
                    print(f"Error reading file {filename}: {e}")
        return results
    except (OSError, ValueError) as e:
        print(f"Error reading vault category: {e}")
        return []
