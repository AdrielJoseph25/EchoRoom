import os
import json
import re
from dotenv import load_dotenv
from google import genai

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def score_argument(argument: str, topic: str) -> dict:
    prompt = f"""You are an expert debate judge. Score this argument on the topic: "{topic}"

Argument to score: "{argument}"

Respond ONLY with valid JSON, no other text:
{{
  "logic": <score 1-10>,
  "evidence": <score 1-10>,
  "persuasiveness": <score 1-10>,
  "clarity": <score 1-10>,
  "overall": <average of above>,
  "feedback": "<one sentence of constructive feedback>"
}}"""

    try:
        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt
        )
        raw = response.text.strip()
        json_match = re.search(r'\{.*\}', raw, re.DOTALL)
        if json_match:
            return json.loads(json_match.group())
        return default_score()
    except Exception as e:
        print(f"Scoring error: {e}")
        return default_score()

def default_score():
    return {
        "logic": 5, "evidence": 5, "persuasiveness": 5,
        "clarity": 5, "overall": 5,
        "feedback": "Could not evaluate this argument."
    }