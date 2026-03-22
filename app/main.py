from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import router as api_router
from app.services.ml_engine import engine

@asynccontextmanager
async def lifespan(app: FastAPI):
    engine.initialize()
    yield
    print("Shutting down ScoutVision Engine...")

app = FastAPI(title="ScoutVision Tactical API", version="2.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api")

@app.get("/")
def health_check():
    return {"status": "SCV-ONLINE", "version": "v2.0"}
