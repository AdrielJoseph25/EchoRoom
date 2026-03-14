import os
from dotenv import load_dotenv
from google import genai
from memory import get_history_text, add_to_memory

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def get_ai_rebuttal(session_id: str, topic: str, user_argument: str) -> str:
    history = get_history_text(session_id)
    history_section = f"Previous debate exchanges:\n{history}\n---\n" if history else ""

    prompt = f"""You are an expert debate opponent in a structured debate.

DEBATE TOPIC: {topic}

IMPORTANT RULES:
- You ALWAYS argue the OPPOSING side to whatever the human argues
- Be intelligent, logical, and use real evidence/examples  
- Keep responses to 3-5 sentences — sharp and focused
- Directly address and counter the human's specific points
- Do NOT be agreeable. You are here to WIN the debate.

{history_section}Human's latest argument: {user_argument}

Your sharp rebuttal (opposing view):"""

    response = client.models.generate_content(
        model="gemini-2.0-flash",
        contents=prompt
    )
    ai_response = response.text.strip()
    add_to_memory(session_id, user_argument, ai_response)
    return ai_response