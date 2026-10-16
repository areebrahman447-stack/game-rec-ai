import json, os
from app.models import Preferences
from app.catalog import filter_candidates, GAMES
from app import llm

def prefs(**kw):
    d = dict(platforms=["PC"], connectivity="Offline", player_modes=["Single-player"], genres=["RPG"])
    d.update(kw); return Preferences(**d)

def raises(fn):
    try: fn()
    except llm.LLMError as e: return e
    raise AssertionError("expected LLMError")

def test_catalog_ids_unique():
    assert len({g["id"] for g in GAMES}) == len(GAMES)

def test_filter_platform_and_genre():
    c = filter_candidates(prefs()); assert c
    for g in c:
        assert "PC" in g["platforms"] and "RPG" in g["genres"] and g["online_offline"] in ("Offline", "Both")

def test_empty_candidates():
    assert filter_candidates(prefs(platforms=["Mobile"], genres=["Horror"])) == []

def test_unknown_id_rejected():
    c = filter_candidates(prefs())
    raw = json.dumps({"picks": [{"game_id": "nope", "match_score": 90, "explanation": "x"}]})
    raises(lambda: llm.recommend(prefs(), c, call=lambda _: raw))

def test_valid_and_malformed():
    c = filter_candidates(prefs())
    ok = json.dumps({"picks": [{"game_id": c[0]["id"], "match_score": 88, "explanation": "Fits."}]})
    assert llm.recommend(prefs(), c, call=lambda _: ok)[0].game["id"] == c[0]["id"]
    raises(lambda: llm.recommend(prefs(), c, call=lambda _: "not json"))

def test_missing_key():
    os.environ.pop("GEMINI_API_KEY", None)
    assert raises(lambda: llm._call_gemini("hi")).status == 503
