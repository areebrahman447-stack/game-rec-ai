# GameRec AI

React + Vite + TypeScript + Tailwind frontend; FastAPI backend; Google Gemini (`google-genai` SDK) for ranking and explanations.
The backend filters `backend/app/data/games.json` (60-game starter catalog), asks Gemini to rank only those candidates, validates the JSON with Pydantic, and rejects any game id not in the candidate list. The initial dataset uses a broad `Console` category rather than guaranteeing support for each individual console brand; verify metadata before making platform-specific claims.

## Run locally (Windows PowerShell; on macOS/Linux use `source .venv/bin/activate` and `cp`)
Backend:
    cd backend
    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    copy .env.example .env        # then put your key in GEMINI_API_KEY
    uvicorn app.main:app --reload --port 8000
Check http://localhost:8000/api/health (`llm_configured` should be true).

Frontend (new terminal):
    cd frontend
    npm install
    copy .env.example .env
    npm run dev                   # http://localhost:5173

## Tests
    cd backend && python -m pytest          # mocked LLM, no API key needed
    cd frontend && npm run build            # type-check + production build

Manual live test: with a real key, run both servers, submit the form, confirm cards appear.
Verify the model name in `GEMINI_MODEL` against Google's current docs (https://ai.google.dev/gemini-api/docs/models).

## Deploy
1. `git init && git add . && git commit -m "GameRec AI"`, create a GitHub repo and push (`.env` is git-ignored).
2. Render: new Web Service, root `backend`, build `pip install -r requirements.txt`, start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set env vars `GEMINI_API_KEY`, `GEMINI_MODEL`, `FRONTEND_ORIGIN` (your Vercel URL).
3. Vercel: import repo, root `frontend`, set `VITE_API_BASE_URL` to the Render URL, deploy.
4. If the Vercel URL changed, update `FRONTEND_ORIGIN` on Render, then test the live site.
Free Gemini tiers have quotas; quota errors show as a friendly message.
