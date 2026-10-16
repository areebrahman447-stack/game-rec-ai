import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
model = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

if not api_key:
    print("ERROR: API key was not loaded from backend/.env")
else:
    print("Testing model:", model)
    try:
        client = genai.Client(
            api_key=api_key,
            http_options=types.HttpOptions(timeout=60000),
        )
        response = client.models.generate_content(
            model=model,
            contents="Reply with exactly: Gemini is working",
        )
        print("SUCCESS:", response.text)
    except Exception as e:
        print("FAILED:", repr(e))
