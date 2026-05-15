import sqlite3
import os
from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.checkpoint.sqlite.aio import AsyncSqliteSaver

def get_storage():
    os.makedirs("backend/data", exist_ok=True)
    conn = sqlite3.connect("backend/data/state.db", check_same_thread=False)
    checkpointer = SqliteSaver(conn)
    return checkpointer

async def get_async_storage():
    os.makedirs("backend/data", exist_ok=True)
    # Note: AsyncSqliteSaver.from_conn_string is a convenient way to create it
    checkpointer = AsyncSqliteSaver.from_conn_string("backend/data/state.db")
    return checkpointer
