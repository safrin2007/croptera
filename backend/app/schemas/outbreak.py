"""Pydantic models for outbreak prediction API."""
from pydantic import BaseModel


class OutbreakPredictionRequest(BaseModel):
    """Input for outbreak risk prediction."""

    latitude: float
    longitude: float
    crop_type: str  # e.g. "tomato", "potato", "wheat"
    days_ahead: int = 7  # forecast window


class OutbreakPredictionResponse(BaseModel):
    """Outbreak risk and recommendations."""

    risk_score: float  # 0–1
    risk_level: str  # e.g. "low", "medium", "high"
    main_factors: list[str]
    recommendations: list[str]
