import json
from pathlib import Path
from .models import Preferences

GAMES = json.loads((Path(__file__).parent / "data" / "games.json").read_text(encoding="utf-8"))
BY_ID = {g["id"]: g for g in GAMES}

def filter_candidates(p: Preferences, limit: int = 20) -> list[dict]:
    scored = []
    for g in GAMES:
        if not set(p.platforms) & set(g["platforms"]):
            continue
        if p.connectivity != "Both" and g["online_offline"] not in (p.connectivity, "Both"):
            continue
        if "Any" not in p.player_modes and not set(p.player_modes) & set(g["player_modes"]):
            continue
        overlap = len(set(p.genres) & set(g["genres"]))
        if p.genres and overlap == 0:
            continue
        scored.append((overlap, g))
    scored.sort(key=lambda x: -x[0])
    return [g for _, g in scored[:limit]]
