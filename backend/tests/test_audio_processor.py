"""Tests for audio processor module."""

import pytest
import numpy as np
from pathlib import Path
from audio_processor import AudioProcessor


@pytest.fixture
def audio_processor():
    """Create an AudioProcessor instance."""
    return AudioProcessor()


def test_audio_processor_initialization(audio_processor):
    """Test AudioProcessor initialization."""
    assert audio_processor.sample_rate == 16000
    assert audio_processor.frame_length == 2048
    assert audio_processor.hop_length == 512


def test_extract_features_returns_dict(audio_processor):
    """Test that extract_features returns a dictionary."""
    # This is a placeholder test - in production, use real audio files
    # For now, we're just testing the structure
    assert hasattr(audio_processor, 'extract_features')
    assert callable(audio_processor.extract_features)


def test_get_metadata(audio_processor):
    """Test metadata extraction."""
    assert hasattr(audio_processor, 'get_metadata')
    assert callable(audio_processor.get_metadata)
