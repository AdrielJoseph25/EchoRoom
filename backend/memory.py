from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.messages import HumanMessage, AIMessage

# Store memories per session
session_memories = {}

def get_memory(session_id: str):
    """Get or create memory for a debate session."""
    if session_id not in session_memories:
        session_memories[session_id] = InMemoryChatMessageHistory()
    return session_memories[session_id]

def add_to_memory(session_id: str, human_msg: str, ai_msg: str):
    """Save a debate turn to memory."""
    memory = get_memory(session_id)
    memory.add_user_message(human_msg)
    memory.add_ai_message(ai_msg)

def get_history_text(session_id: str) -> str:
    """Get conversation history as readable text."""
    memory = get_memory(session_id)
    history = []
    for msg in memory.messages:
        if isinstance(msg, HumanMessage):
            history.append(f"Human: {msg.content}")
        elif isinstance(msg, AIMessage):
            history.append(f"AI: {msg.content}")
    return "\n".join(history)

def clear_memory(session_id: str):
    """Clear memory for a session."""
    if session_id in session_memories:
        del session_memories[session_id]