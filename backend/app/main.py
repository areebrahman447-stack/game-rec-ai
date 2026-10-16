import os
from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .models import Preferences
from .catalog import GAMES, filter_candidates
from . import llm

app = FastAPI(title="GameRec AI")
origins = [o.strip() for o in os.getenv("FRONTEND_ORIGIN", "http://localhost:5173").split(",")]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_methods=["GET", "POST"], allow_headers=["Content-Type"])

@app.get("/api/health")
def health():
    return {"status": "ok", "llm_configured": bool(os.getenv("GEMINI_API_KEY"))}

@app.get("/api/games")
def games():
    return GAMES

@app.post("/api/recommendations")
def recommendations(p: Preferences):
    candidates = filter_candidates(p)
    if not candidates:
        return {"count": 0, "recommendations": [], "message": "No games in the catalog match these preferences."}
    try:
        recs = llm.recommend(p, candidates)
    except llm.LLMError as e:
        raise HTTPException(status_code=e.status, detail=str(e))
    return {"count": len(recs), "recommendations": [r.model_dump() for r in recs]}
