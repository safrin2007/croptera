"""
Outbreak risk prediction based on location, crop, weather, and soil data.
"""
from fastapi import APIRouter, HTTPException

from app.schemas.outbreak import OutbreakPredictionRequest, OutbreakPredictionResponse
from app.services.outbreak_service import predict_outbreak_risk

router = APIRouter()


@router.post("/predict", response_model=OutbreakPredictionResponse)
async def predict_outbreak(request: OutbreakPredictionRequest):
    """Predict likelihood of disease outbreak for a crop in a given location and conditions."""
    try:
        result = await predict_outbreak_risk(request)
        return result
    except Exception as e:
        raise HTTPException(500, f"Outbreak prediction failed: {str(e)}")
