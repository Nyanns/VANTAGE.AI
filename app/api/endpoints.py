from fastapi import APIRouter, HTTPException
from app.core.schemas import PredictRequest
from app.services.ml_engine import engine

router = APIRouter()

@router.get("/moneyball")
def get_moneyball():
    return engine.get_moneyball_gems()

@router.get("/search")
def search_players(q: str = ''):
    return engine.search(q.lower())

@router.post("/predict")
def predict_value(req: PredictRequest):
    try:
        res = engine.predict_value_v3(req)
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/doppelganger")
def find_doppelganger(q: str):
    res = engine.get_doppelgangers_by_name(q.lower())
    if not res:
        raise HTTPException(status_code=404, detail="Player DNA footprint not found")
    return res
