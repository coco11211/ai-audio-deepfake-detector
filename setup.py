"""Setup script for AI Audio Deepfake Detector."""

from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="ai-audio-deepfake-detector",
    version="1.0.0",
    author="AI Audio Deepfake Detector Team",
    description="AI-powered audio deepfake detection application",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/yourusername/ai-audio-deepfake-detector",
    packages=find_packages(),
    classifiers=[
        "Development Status :: 4 - Beta",
        "Intended Audience :: Developers",
        "Topic :: Multimedia :: Sound/Audio :: Analysis",
        "License :: OSI Approved :: MIT License",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
    ],
    python_requires=">=3.8",
    install_requires=[
        "fastapi>=0.109.0",
        "uvicorn[standard]>=0.27.0",
        "python-multipart>=0.0.6",
        "pydantic>=2.5.3",
        "pydantic-settings>=2.1.0",
        "numpy>=1.24.3",
        "scipy>=1.11.4",
        "librosa>=0.10.1",
        "soundfile>=0.12.1",
        "torch>=2.1.2",
        "torchaudio>=2.1.2",
        "scikit-learn>=1.3.2",
        "joblib>=1.3.2",
        "aiofiles>=23.2.1",
    ],
)
