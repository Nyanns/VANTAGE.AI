from pydantic import BaseModel

class PredictRequest(BaseModel):
    age: float = 23
    height: float = 185
    weight: float = 78
    foot: str = "LEFT"
    goals: float = 0.42
    assists: float = 0.18
    xg: float = 0.48
    pass_pct: float = 84.2
    caps: float = 10
    contract: float = 2.5
    league_tier: int = 1
