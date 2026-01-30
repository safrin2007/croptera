"""Application configuration."""
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Load from environment or .env."""

    app_name: str = "Crop Disease Prediction API"
    debug: bool = False

    # Path to trained disease detection model (e.g. .pt, .pth, or ONNX)
    disease_model_path: str | None = None

    # Weather API (e.g. Open-Meteo base URL or API key for other providers)
    weather_api_base: str = "https://api.open-meteo.com/v1"
    weather_api_key: str | None = None

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
