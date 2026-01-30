"""Pydantic models for disease detection API."""
from pydantic import BaseModel


class TreatmentSuggestion(BaseModel):
    """A single treatment recommendation."""

    method: str
    description: str
    dosage_timing: str | None = None


class DiseasePrediction(BaseModel):
    """Response after analyzing a crop image."""

    disease_label: str
    confidence: float
    treatment_suggestions: list[TreatmentSuggestion]
