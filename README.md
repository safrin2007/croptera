# AI-Driven Crop Disease Prediction and Management System

An AI-based system that helps farmers detect crop diseases early, get treatment suggestions, and predict future disease outbreaks using images, weather, and soil data.

## Goals

- **Early disease detection** — Identify crop diseases from photos uploaded via mobile app
- **Treatment guidance** — Suggest proper treatment methods for detected diseases
- **Outbreak prediction** — Predict likelihood of future outbreaks using weather and soil data
- **Smart farming** — Reduce crop loss, improve yield, and support sustainable agriculture

## Architecture Overview

```
┌─────────────────┐     ┌──────────────────────────────────────────────────┐
│   Mobile / Web  │────▶│                    Backend API                   │
│   Client App    │     │  • Image upload  • Auth  • Farmer/field metadata  │
└─────────────────┘     └───────────────────────────┬────────────────────┘
                                                      │
         ┌────────────────────────────────────────────┼────────────────────────────────────────────┐
         │                                            │                                            │
         ▼                                            ▼                                            ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────────────┐
│  Disease        │     │  Treatment       │     │  Outbreak       │     │  Weather / Soil         │
│  Detection      │     │  Recommender     │     │  Prediction     │     │  Data Service           │
│  (Image ML)     │     │  (Rules / LLM)   │     │  (ML + env)     │     │  (APIs / sensors)       │
└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────────────┘
```

## Repository Structure

```
project/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/             # REST endpoints
│   │   ├── core/            # config, security
│   │   ├── models/          # DB / Pydantic models
│   │   ├── services/        # business logic
│   │   └── ml/              # ML inference (disease, outbreak)
│   └── requirements.txt
├── ml/                      # Training & model assets (optional separate repo)
│   ├── disease_detection/   # Image classification for diseases
│   └── outbreak_prediction/ # Weather/soil-based prediction
├── mobile/                  # Mobile app (e.g. React Native / Flutter) — placeholder
├── docs/                    # API spec, design docs
└── README.md
```

## Tech Stack (Suggested)

| Layer        | Technology |
|-------------|------------|
| Backend API | Python 3.11+, FastAPI |
| Disease ML  | PyTorch or TensorFlow, image classification (e.g. ResNet/EfficientNet) |
| Outbreak ML | Scikit-learn / XGBoost + weather/soil features |
| Data        | Weather API (e.g. Open-Meteo), soil/field data (APIs or manual input) |
| Mobile      | React Native, Flutter, or PWA (TBD) |

## Quick Start

### Backend (API + ML inference)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
cp .env.example .env     # Edit with your keys and paths
uvicorn app.main:app --reload
```

API docs: `http://localhost:8000/docs`

### Environment Variables

See `backend/.env.example`. Include:

- `WEATHER_API_KEY` (if using a paid weather API)
- `MODEL_PATH` or `MODEL_REGISTRY_URL` for disease detection model
- Database URL when you add persistence

## Key Features to Implement

1. **Image upload & disease detection** — Accept crop images, return disease label and confidence.
2. **Treatment suggestions** — Map disease → treatments (chemical/organic, dosage, timing).
3. **Outbreak prediction** — Input: location, crop, weather forecast, soil; output: risk score and recommendations.
4. **Farmer/field management** — Optional: fields, crop types, history for better predictions.

## Data Sources for ML

- **Disease images:** [PlantVillage](https://github.com/spMohanty/PlantVillage-Dataset), [PlantDoc](https://github.com/pratikkayal/PlantDoc-Object-Detection-Dataset), or similar.
- **Weather:** Open-Meteo (free), or other ag-weather APIs.
- **Soil:** National/regional soil databases or farmer-reported data.

## License

MIT (or your choice).
