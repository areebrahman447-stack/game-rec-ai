from typing import Literal
from pydantic import BaseModel, Field

Platform = Literal["PC", "Mobile", "Console"]
Mode = Literal["Single-player", "Multiplayer", "Co-op", "Any"]

class Preferences(BaseModel):
    platforms: list[Platform] = Field(min_length=1, max_length=3)
    connectivity: Literal["Online", "Offline", "Both"]
    player_modes: list[Mode] = Field(min_length=1, max_length=4)
    genres: list[str] = Field(default_factory=list, max_length=16)  # empty = any genre

class LLMPick(BaseModel):
    game_id: str
    match_score: int = Field(ge=0, le=100)
    explanation: str = Field(max_length=500)

class LLMOutput(BaseModel):
    picks: list[LLMPick]

class Recommendation(BaseModel):
    game: dict  # verified catalog fields only
    match_score: int  # AI estimate, not an objective rating
    explanation: str  # AI-generated
