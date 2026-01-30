from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from PIL import Image
import io

from model import predict_disease
from utils import preprocess_image, get_treatment

app = FastAPI(title="AI Crop Disease Prediction System")

@app.post("/predict-disease/")
async def predict_crop_disease(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        processed_image = preprocess_image(image)

        disease, confidence = predict_disease(processed_image)
        treatment = get_treatment(disease)

        return JSONResponse({
            "disease": disease,
            "confidence": round(confidence * 100, 2),
            "treatment": treatment
        })

    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )

@app.post("/predict-future-risk/")
async def predict_future_disease(weather: dict, soil: dict):
    # Simple logic (can be replaced with ML model)
    risk = "Low"

    if weather["humidity"] > 70 and weather["temperature"] > 25:
        risk = "High"

    return {
        "future_disease_risk": risk,
        "recommendation": "Monitor crops regularly and apply preventive spray."
    }