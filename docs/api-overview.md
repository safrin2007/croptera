# API Overview

Base URL: `http://localhost:8000` (when running with `uvicorn app.main:app --reload`).

Interactive docs: [http://localhost:8000/docs](http://localhost:8000/docs).

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Service info and links |
| GET | `/health` | Health check |
| POST | `/api/disease/predict` | Upload crop image → disease label, confidence, treatment suggestions |
| POST | `/api/outbreak/predict` | JSON body (lat, lon, crop_type, days_ahead) → risk score and recommendations |

## Disease prediction (image)

- **Request:** `POST /api/disease/predict` with `multipart/form-data`, field name `file`, image file (e.g. JPEG/PNG).
- **Response:** `{ "disease_label": "...", "confidence": 0.85, "treatment_suggestions": [...] }`.

## Outbreak prediction

- **Request:** `POST /api/outbreak/predict` with JSON:
  - `latitude`, `longitude` (float)
  - `crop_type` (string, e.g. `"tomato"`)
  - `days_ahead` (int, default 7)
- **Response:** `{ "risk_score": 0.25, "risk_level": "low", "main_factors": [...], "recommendations": [...] }`.
