"""
Outbreak risk prediction from weather and soil data.
Placeholder: returns mock risk; replace with real weather API + trained model.
"""
from app.schemas.outbreak import (
    OutbreakPredictionRequest,
    OutbreakPredictionResponse,
)


async def predict_outbreak_risk(request: OutbreakPredictionRequest) -> OutbreakPredictionResponse:
    """
    Predict disease outbreak risk for the given location, crop, and time window.
    In production: fetch weather forecast (e.g. Open-Meteo), optional soil data,
    then run a trained model (e.g. sklearn/XGBoost) to output risk score.
    """
    # Placeholder: no weather fetch or model — return a safe default
    # TODO: httpx.get(weather_api_url), build feature vector, model.predict_proba()
    risk_score = 0.25
    risk_level = "low"
    main_factors = [
        "Weather forecast not yet integrated",
        "Soil data not yet integrated",
    ]
    recommendations = [
        "Monitor crops regularly and upload photos for disease detection.",
        "Integrate weather API and outbreak model for accurate risk prediction.",
    ]
    return OutbreakPredictionResponse(
        risk_score=risk_score,
        risk_level=risk_level,
        main_factors=main_factors,
        recommendations=recommendations,
    )
