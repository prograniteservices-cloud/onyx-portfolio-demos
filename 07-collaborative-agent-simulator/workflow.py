from autogen import GroupChat, GroupChatManager
from agents import coder, reviewer, executor, llm_config

# Task 3.1: Group Chat Setup
groupchat = GroupChat(
    agents=[coder, reviewer, executor],
    messages=[],
    max_round=12,
    speaker_selection_method="auto",
    allow_repeat_speaker=False
)

manager = GroupChatManager(
    groupchat=groupchat,
    llm_config=llm_config
)
