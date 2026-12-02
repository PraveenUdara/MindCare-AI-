from itertools import product
from pathlib import Path
from typing import Literal

import joblib
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


MODEL_PATH = Path(__file__).with_name("meditation_model.pkl")

ENVIRONMENTS = ["Beach", "Forest", "Night Sky", "Rain"]
SOUND_TYPES = ["Music", "Nature", "Silence"]
SESSION_DURATIONS = ["5 min", "10 min", "15 min", "20 min"]
COMPLEXITY_LABELS = {0: "Medium", 1: "Simple"}

AGE_LABELS = {
    "below-25": "Below 25",
    "25-50": "25-50",
    "above-50": "Above 50",
}

PURPOSE_LABELS = {
    "relaxation": "Relaxation",
    "better-sleep": "Better Sleep",
    "calm-mind": "Calm Mind",
    "stress-relief": "Stress Relief",
    "focus-improvement": "Focus Improvement",
    "emotional-comfort": "Emotional Comfort",
}

INTERACTION_LABELS = {
    "tap": "Tap",
    "hold": "Hold",
    "swipe": "Swipe",
    "guided-breathing": "Guided Breathing",
}


class RecommendationRequest(BaseModel):
    age_group: Literal["below-25", "25-50", "above-50"]
    meditation_purpose: Literal[
        "relaxation",
        "better-sleep",
        "calm-mind",
        "stress-relief",
        "focus-improvement",
        "emotional-comfort",
    ]
    interaction_style: Literal["tap", "hold", "swipe", "guided-breathing"]


class RecommendationResponse(BaseModel):
    Recommended_Environment: str
    Recommended_Sound_Type: str
    Recommended_Session_Duration: str
    Recommended_Complexity: str
    confidence: float = Field(ge=0, le=1)


app = FastAPI(title="Oral Cancer Care AI Recommendation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = joblib.load(MODEL_PATH)
feature_names = list(model.feature_names_in_)


def encode_candidate(
    *,
    age_group: str,
    meditation_purpose: str,
    interaction_style: str,
    environment: str,
    sound_type: str,
    duration: str,
) -> pd.DataFrame:
    row = {feature: 0 for feature in feature_names}
    values = {
        "Age_Group": age_group,
        "Meditation_Purpose": meditation_purpose,
        "Interaction_Style": interaction_style,
        "Recommended_Environment": environment,
        "Recommended_Sound_Type": sound_type,
        "Recommended_Session_Duration": duration,
    }

    for column, value in values.items():
        feature = f"{column}_{value}"
        if feature in row:
            row[feature] = 1

    return pd.DataFrame([row], columns=feature_names)


def preference_score(purpose: str, interaction: str, environment: str, sound_type: str, duration: str) -> float:
    score = 0.0

    purpose_matches = {
        "Relaxation": {"Forest": 0.9, "Beach": 0.7, "Rain": 0.6},
        "Better Sleep": {"Night Sky": 1.0, "Rain": 0.8, "Beach": 0.5},
        "Calm Mind": {"Forest": 1.0, "Beach": 0.7, "Night Sky": 0.6},
        "Stress Relief": {"Rain": 1.0, "Forest": 0.8, "Beach": 0.6},
        "Focus Improvement": {"Forest": 0.9, "Rain": 0.6, "Beach": 0.5},
        "Emotional Comfort": {"Night Sky": 0.9, "Beach": 0.8, "Forest": 0.6},
    }
    sound_matches = {
        "Relaxation": {"Nature": 0.8, "Music": 0.6},
        "Better Sleep": {"Silence": 0.9, "Nature": 0.7},
        "Calm Mind": {"Nature": 0.8, "Silence": 0.7},
        "Stress Relief": {"Nature": 0.9, "Music": 0.6},
        "Focus Improvement": {"Silence": 0.8, "Nature": 0.6},
        "Emotional Comfort": {"Music": 0.8, "Nature": 0.7},
    }
    duration_matches = {
        "Relaxation": {"10 min": 0.8, "15 min": 0.7},
        "Better Sleep": {"20 min": 0.9, "15 min": 0.8},
        "Calm Mind": {"10 min": 0.8, "15 min": 0.7},
        "Stress Relief": {"10 min": 0.8, "15 min": 0.7},
        "Focus Improvement": {"5 min": 0.8, "10 min": 0.7},
        "Emotional Comfort": {"15 min": 0.8, "10 min": 0.7},
    }

    score += purpose_matches.get(purpose, {}).get(environment, 0.2)
    score += sound_matches.get(purpose, {}).get(sound_type, 0.2)
    score += duration_matches.get(purpose, {}).get(duration, 0.2)

    if interaction == "Guided Breathing" and duration in {"10 min", "15 min"}:
        score += 0.25
    if interaction == "Tap" and duration == "5 min":
        score += 0.2
    if interaction == "Hold" and environment in {"Rain", "Night Sky"}:
        score += 0.2
    if interaction == "Swipe" and environment == "Beach":
        score += 0.2

    return score


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/recommend", response_model=RecommendationResponse)
def recommend(payload: RecommendationRequest) -> RecommendationResponse:
    age_group = AGE_LABELS[payload.age_group]
    purpose = PURPOSE_LABELS[payload.meditation_purpose]
    interaction = INTERACTION_LABELS[payload.interaction_style]

    best = None
    for environment, sound_type, duration in product(ENVIRONMENTS, SOUND_TYPES, SESSION_DURATIONS):
        encoded = encode_candidate(
            age_group=age_group,
            meditation_purpose=purpose,
            interaction_style=interaction,
            environment=environment,
            sound_type=sound_type,
            duration=duration,
        )
        prediction = int(model.predict(encoded)[0])
        probabilities = model.predict_proba(encoded)[0] if hasattr(model, "predict_proba") else [0.5, 0.5]
        confidence = float(max(probabilities))
        score = confidence + preference_score(purpose, interaction, environment, sound_type, duration)

        candidate = {
            "environment": environment,
            "sound_type": sound_type,
            "duration": duration,
            "complexity": COMPLEXITY_LABELS.get(prediction, str(prediction)),
            "confidence": confidence,
            "score": score,
        }
        if best is None or candidate["score"] > best["score"]:
            best = candidate

    return RecommendationResponse(
        Recommended_Environment=best["environment"],
        Recommended_Sound_Type=best["sound_type"],
        Recommended_Session_Duration=best["duration"],
        Recommended_Complexity=best["complexity"],
        confidence=round(best["confidence"], 3),
    )
