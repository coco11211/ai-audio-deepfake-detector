"""Pydantic models for API request/response validation."""

from typing import Dict, Optional, List
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    """Health check response model."""
    status: str
    model_loaded: bool


class AudioMetadata(BaseModel):
    """Audio file metadata."""
    duration: float
    sample_rate: int
    channels: int
    format: str


class AnalysisResponse(BaseModel):
    """Audio analysis response model."""
    filename: str
    is_deepfake: bool
    confidence: float = Field(..., ge=0.0, le=1.0)
    deepfake_probability: float = Field(..., ge=0.0, le=1.0)
    authentic_probability: float = Field(..., ge=0.0, le=1.0)
    features: Dict[str, float]
    metadata: AudioMetadata
    message: str
