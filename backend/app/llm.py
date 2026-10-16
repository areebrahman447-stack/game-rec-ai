
import time
import json
import os

from pydantic import ValidationError
from .models import LLMOutput, Preferences, Recommendation
from .catalog import BY_ID


class LLMError(Exception):
    def __init__(self, message: str, status: int = 502):
        super().__init__(message)
        self.status = status


def _call_gemini(prompt: str) -> str:
    key = os.getenv("GEMINI_API_KEY")

    if not key:
        raise LLMError(
            "GEMINI_API_KEY is not configured. Add it to backend/.env.",
            503,
        )

    from google import genai
    from google.genai import types

    client = genai.Client(
        api_key=key,
        http_options=types.HttpOptions(timeout=60000),
    )

   
    try:
        for attempt in range(3):
            try:
                response = client.models.generate_content(
                    model=os.getenv("GEMINI_MODEL", "gemini-3.8-flash"),
                    contents=prompt,
                    config=types.GenerateContentConfig(
    response_mime_type="application/json",
    response_schema=LLMOutput,
    temperature=0.4,
    thinking_config=types.ThinkingConfig(thinking_level="low"),
),
                )
                return response.text or ""

            except Exception as e:
                msg = str(e).lower()

                if (
                        "503" in msg
                        or "504" in msg
                        or "unavailable" in msg
                        or "deadline_exceeded" in msg
                        or "deadline expired" in msg
):
                    if attempt < 2:
                        time.sleep(2 * (attempt + 1))
                        continue

                raise

    except Exception as e:
        print(f"Gemini API error: {e!r}")
        msg = str(e).lower()

        if "429" in msg or "quota" in msg or "resource_exhausted" in msg:
            raise LLMError(
                "The AI service is rate limited or out of quota. Try again shortly.",
                429,
            )

        if "timeout" in msg or "deadline" in msg:
            raise LLMError("The AI service timed out. Please try again.", 504)

        if "503" in msg or "unavailable" in msg:
            raise LLMError(
                "Gemini is temporarily busy. Please try again shortly.",
                503,
            )

        raise LLMError(
            "The AI service is unavailable. Check the backend terminal for details.",
            502,
        )

        return response.text or ""

    except Exception as e:
        print(f"Gemini API error: {e!r}")
        msg = str(e).lower()

        if "429" in msg or "quota" in msg or "resource_exhausted" in msg:
            raise LLMError(
                "The AI service is rate limited or out of quota. Try again shortly.",
                429,
            )

        if "timeout" in msg or "deadline" in msg:
            raise LLMError(
                "The AI service timed out. Please try again.",
                504,
            )

        raise LLMError(
            "The AI service is unavailable. Check the backend terminal for details.",
            502,
        )


def recommend(
    p: Preferences,
    candidates: list[dict],
    call=_call_gemini,
    n: int = 8,
) -> list[Recommendation]:

    slim = [
        {
            k: g[k]
            for k in (
                "id",
                "title",
                "description",
                "genres",
                "platforms",
                "online_offline",
                "player_modes",
            )
        }
        for g in candidates
    ]

    prompt = (
        f"You rank video games for a user. Pick up to {n} games ONLY "
        "from the candidate list, best match first. "
        "Use only the game ids provided; never invent games or facts. "
        "Explanations: 1-2 sentences, based only on the supplied metadata. "
        "match_score is your 0-100 estimate of fit.\n"
        f"User preferences: {p.model_dump_json()}\n"
        f"Candidates: {json.dumps(slim)}"
    )

    raw = call(prompt)

    try:
        out = LLMOutput.model_validate_json(raw)
    except ValidationError:
        raise LLMError(
            "The AI returned an unreadable response. Please try again.",
            502,
        )

    allowed = {c["id"] for c in candidates}
    seen = set()
    recs = []

    for pick in out.picks:
        if pick.game_id in seen or pick.game_id not in allowed:
            continue

        seen.add(pick.game_id)
        recs.append(
            Recommendation(
                game=BY_ID[pick.game_id],
                match_score=pick.match_score,
                explanation=pick.explanation,
            )
        )

    if not recs:
        raise LLMError(
            "The AI did not return any valid recommendations. Please try again.",
            502,
        )

    return recs[:n]
