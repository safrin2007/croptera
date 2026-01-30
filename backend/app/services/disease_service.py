"""
Disease detection and treatment suggestion logic.
Uses ML inference for image classification and a lookup for treatments.
"""
from app.ml.disease_detector import DiseaseDetector
from app.schemas.disease import TreatmentSuggestion

# Lazy-loaded detector (loads model on first use)
_detector: DiseaseDetector | None = None


def _get_detector() -> DiseaseDetector:
    global _detector
    if _detector is None:
        _detector = DiseaseDetector()
    return _detector


async def predict_disease(image_bytes: bytes):
    """Run disease detection on image. Returns object with disease_label and confidence."""
    detector = _get_detector()
    label, confidence = await detector.predict(image_bytes)
    class Result:
        disease_label = label
        confidence = confidence
    return Result()


def get_treatments(disease_label: str) -> list[TreatmentSuggestion]:
    """
    Map disease label to treatment suggestions.
    Replace with DB or richer rules in production.
    """
    # Placeholder: static mapping. Expand with real agronomic data.
    treatments_db: dict[str, list[dict]] = {
        "healthy": [],
        "early_blight": [
            {
                "method": "Remove infected leaves",
                "description": "Prune and destroy affected foliage to reduce spread.",
                "dosage_timing": "As soon as symptoms appear",
            },
            {
                "method": "Fungicide (chlorothalonil or copper)",
                "description": "Apply preventively or at first sign of disease.",
                "dosage_timing": "Follow product label; repeat every 7–10 days if needed",
            },
        ],
        "late_blight": [
            {
                "method": "Fungicide (e.g. copper-based or specific late blight products)",
                "description": "Apply at first signs; ensure good coverage.",
                "dosage_timing": "As per label; may need repeated applications in wet weather",
            },
        ],
        "powdery_mildew": [
            {
                "method": "Sulfur or potassium bicarbonate",
                "description": "Organic options for mildew control.",
                "dosage_timing": "Early morning or evening; avoid high heat",
            },
        ],
    }
    entries = treatments_db.get(disease_label.lower().replace(" ", "_"), [])
    if not entries:
        entries = [
            {
                "method": "Consult local extension or agronomist",
                "description": f"No predefined treatments for '{disease_label}'. Get site-specific advice.",
                "dosage_timing": None,
            }
        ]
    return [TreatmentSuggestion(**e) for e in entries]
