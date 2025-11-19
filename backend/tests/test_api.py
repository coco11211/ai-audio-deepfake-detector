"""Tests for FastAPI endpoints."""

import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_root_endpoint():
    """Test root endpoint."""
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert "name" in data
    assert "version" in data
    assert "status" in data
    assert data["status"] == "running"


def test_health_endpoint():
    """Test health check endpoint."""
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert "status" in data
    assert "model_loaded" in data
    assert data["status"] == "healthy"


def test_analyze_endpoint_no_file():
    """Test analyze endpoint without file."""
    response = client.post("/analyze")
    assert response.status_code == 422  # Unprocessable Entity


def test_analyze_endpoint_invalid_file_type():
    """Test analyze endpoint with invalid file type."""
    # Create a fake text file
    files = {"file": ("test.txt", b"not an audio file", "text/plain")}
    response = client.post("/analyze", files=files)
    assert response.status_code == 400
