"""
AI-Driven Crop Disease Prediction and Management System — Backend API.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import disease, outbreak, health

app = FastAPI(
    title="Crop Disease Prediction & Management API",
    description="Detect crop diseases from images, get treatment suggestions, and predict outbreak risk.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/health", tags=["Health"])
app.include_router(disease.router, prefix="/api/disease", tags=["Disease Detection"])
app.include_router(outbreak.router, prefix="/api/outbreak", tags=["Outbreak Prediction"])


@app.get("/")
def root():
    return {
        "service": "Crop Disease Prediction & Management API",
        "docs": "/docs",
        "health": "/health",
    }
