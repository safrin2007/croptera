"""
Disease detection from crop images.
Accepts image uploads, returns disease label, confidence, and treatment suggestions.
"""
from fastapi import APIRouter, File, HTTPException, UploadFile

from app.schemas.disease import DiseasePrediction, TreatmentSuggestion
from app.services.disease_service import predict_disease, get_treatments

router = APIRouter()


@router.post("/predict", response_model=DiseasePrediction)
async def predict(file: UploadFile = File(...)):
    """Analyze an uploaded crop image and return disease prediction and treatment suggestions."""
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(400, "File must be an image (e.g. image/jpeg, image/png)")

    contents = await file.read()

    try:
        prediction = await predict_disease(contents)
    except Exception as e:
        raise HTTPException(500, f"Disease detection failed: {str(e)}")

    treatments = get_treatments(prediction.disease_label)
    return DiseasePrediction(
        disease_label=prediction.disease_label,
        confidence=prediction.confidence,
        treatment_suggestions=treatments,
    )
