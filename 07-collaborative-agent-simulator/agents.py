import os
from dotenv import load_dotenv
from autogen import AssistantAgent, UserProxyAgent

load_dotenv()

# Task 1.1: Configure LLM for Gemini / Vertex AI
# Prefer AI Studio (Gemini) if GOOGLE_API_KEY is present, otherwise setup for Vertex AI
gemini_api_key = os.environ.get("GOOGLE_API_KEY")
vertex_project = os.environ.get("PROJECT_ID")

config_list = []

if gemini_api_key:
    config_list.append({
        "model": "gemini-1.5-pro",
        "api_key": gemini_api_key,
        "api_type": "google"
    })

if vertex_project:
    config_list.append({
        "model": "gemini-1.5-pro",
        "api_type": "vertexai",
        "project_id": vertex_project,
        "location": os.environ.get("LOCATION", "us-central1")
    })

# Fallback/Default if nothing is set (to guide the user)
if not config_list:
    print("Warning: No API keys found in .env. Defaulting to empty config.")

llm_config = {
    "config_list": config_list,
    "cache_seed": 42,
}

# Task 2.1: Define the Coder Agent
coder = AssistantAgent(
    name="Coder",
    llm_config=llm_config,
    system_message="You are a senior Python developer. Write clean, efficient code based on requirements. "
                   "Always provide the full code block and explain your logic briefly."
)

# Task 2.2: Define the Reviewer Agent
reviewer = AssistantAgent(
    name="Reviewer",
    llm_config=llm_config,
    system_message="You are a senior security and QA engineer. Critique Python code for logic errors, security vulnerabilities, "
                   "and edge cases. Suggest improvements or fixes. If the code is perfect, say 'LGTM'."
)

# Task 2.3: Define the Executor Agent
executor = UserProxyAgent(
    name="Executor",
    system_message="Execute the provided Python code and return the output. You should only execute code from the Coder.",
    code_execution_config={
        "last_n_messages": 3,
        "work_dir": "output/execution",
        "use_docker": False,
    },
    human_input_mode="NEVER",
)
