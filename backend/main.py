"""Main FastAPI application for audio deepfake detection."""

import logging
import shutil
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn

from config import settings
from audio_processor import AudioProcessor
from deepfake_detector import DeepfakeDetector
from models import AnalysisResponse, HealthResponse

# Configure logging
logging.basicConfig(
    level=getattr(logging, settings.LOG_LEVEL),
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="AI Audio Deepfake Detector API",
    description="Backend API for detecting deepfake audio",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize components
audio_processor = AudioProcessor()
deepfake_detector = DeepfakeDetector()


@app.on_event("startup")
async def startup_event():
    """Initialize application on startup."""
    logger.info("Starting AI Audio Deepfake Detector API")
    deepfake_detector.load_model()


@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown."""
    logger.info("Shutting down AI Audio Deepfake Detector API")
    # Clean up temporary files
    if settings.UPLOAD_DIR.exists():
        for file in settings.UPLOAD_DIR.glob("*"):
            try:
                file.unlink()
            except Exception as e:
                logger.error(f"Error deleting {file}: {e}")


@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint."""
    return HealthResponse(
        status="healthy",
        model_loaded=deepfake_detector.model_loaded
    )


@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_audio(file: UploadFile = File(...)):
    """
    Analyze an audio file for deepfake detection.

    Args:
        file: Audio file to analyze

    Returns:
        Analysis results including confidence scores
    """
    # Validate file extension
    file_ext = Path(file.filename).suffix.lower()
    if file_ext not in settings.ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format. Allowed: {settings.ALLOWED_EXTENSIONS}"
        )

    # Save uploaded file temporarily
    temp_path = settings.UPLOAD_DIR / file.filename
    try:
        with temp_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        logger.info(f"Processing file: {file.filename}")

        # Process audio
        audio_features = audio_processor.extract_features(temp_path)

        # Detect deepfake
        result = deepfake_detector.predict(audio_features)

        # Get audio metadata
        metadata = audio_processor.get_metadata(temp_path)

        return AnalysisResponse(
            filename=file.filename,
            is_deepfake=result["is_deepfake"],
            confidence=result["confidence"],
            deepfake_probability=result["deepfake_probability"],
            authentic_probability=result["authentic_probability"],
            features=audio_features,
            metadata=metadata,
            message=result["message"]
        )

    except Exception as e:
        logger.error(f"Error processing {file.filename}: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")

    finally:
        # Clean up temporary file
        if temp_path.exists():
            temp_path.unlink()


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "name": "AI Audio Deepfake Detector API",
        "version": "1.0.0",
        "status": "running"
    }


def main():
    """Run the API server."""
    uvicorn.run(
        "main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        workers=settings.API_WORKERS,
        reload=False
    )


if __name__ == "__main__":
    main()
