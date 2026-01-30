# Outbreak Prediction Model (Training)

Placeholder for training a model that predicts disease outbreak risk from weather and soil features.

## Suggested steps

1. **Features:** Collect or simulate: location (lat/lon), crop type, daily/min temp, humidity, rainfall, soil pH/moisture (if available). Align with historical “outbreak” labels (e.g. from farmer reports or disease incidence data).

2. **Model:** Train a classifier or regressor (e.g. Random Forest, XGBoost, or small neural net) to predict risk score or class. Save with joblib or ONNX.

3. **Integration:** In `backend/app/services/outbreak_service.py`, fetch weather (e.g. Open-Meteo), build the same feature vector, and call the trained model.
