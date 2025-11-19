# AI Audio Deepfake Detector

<div align="center">

🎵 **Advanced AI-Powered Audio Authenticity Analysis**

A production-ready Windows 11 application for detecting AI-generated and manipulated audio using machine learning.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows%2011-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [System Requirements](#-system-requirements)
- [Installation](#-installation)
- [Usage](#-usage)
- [Building from Source](#-building-from-source)
- [Architecture](#-architecture)
- [Technology Stack](#-technology-stack)
- [Development](#-development)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Core Functionality
- **🔍 Advanced Deepfake Detection**: State-of-the-art ML algorithms to identify AI-generated audio
- **📊 Real-time Analysis**: Fast processing with detailed confidence scores
- **📈 Audio Visualization**: Interactive waveform display and spectrogram analysis
- **🎯 High Accuracy**: Pre-trained models optimized for audio deepfake detection
- **💾 Export Results**: Save analysis reports in JSON format

### User Experience
- **🎨 Modern UI**: Beautiful, intuitive interface designed for Windows 11
- **⚡ Fast Performance**: Optimized for quick analysis of large audio files
- **🔄 Drag & Drop**: Easy file upload with drag-and-drop support
- **📱 Responsive Design**: Adaptive layout for different screen sizes
- **🌐 Offline Capable**: Works without internet connection

### Supported Formats
- WAV (Waveform Audio File Format)
- MP3 (MPEG Audio Layer III)
- FLAC (Free Lossless Audio Codec)
- OGG (Ogg Vorbis)
- M4A (MPEG-4 Audio)

---

## 🖼️ Screenshots

### Main Interface
![Main Interface](docs/screenshots/main-interface.png)

### Analysis Results
![Analysis Results](docs/screenshots/analysis-results.png)

### Audio Visualization
![Audio Visualization](docs/screenshots/waveform.png)

---

## 💻 System Requirements

### Minimum Requirements
- **OS**: Windows 11 (64-bit)
- **Processor**: Intel Core i3 or AMD equivalent
- **RAM**: 4 GB
- **Storage**: 500 MB available space
- **Display**: 1280x720 resolution

### Recommended Requirements
- **OS**: Windows 11 (64-bit)
- **Processor**: Intel Core i5 or AMD equivalent
- **RAM**: 8 GB or more
- **Storage**: 1 GB available space
- **Display**: 1920x1080 resolution or higher

---

## 📦 Installation

### Option 1: Download Pre-built Executable (Recommended)

1. Download the latest release from [Releases](https://github.com/yourusername/ai-audio-deepfake-detector/releases)
2. Extract the ZIP file to your desired location
3. Run `AI Audio Deepfake Detector.exe`

### Option 2: Install from Source

#### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [Python](https://www.python.org/) (3.8 or higher)
- [Git](https://git-scm.com/)

#### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-audio-deepfake-detector.git
   cd ai-audio-deepfake-detector
   ```

2. **Run the installation script**
   ```bash
   install_dependencies.bat
   ```

   Or manually install dependencies:
   ```bash
   # Install Node.js dependencies
   npm install

   # Install Python dependencies
   cd backend
   pip install -r requirements.txt
   cd ..
   ```

3. **Start the application**
   ```bash
   npm start
   ```

---

## 🚀 Usage

### Quick Start

1. **Launch the application**
   - Double-click `AI Audio Deepfake Detector.exe` (or run `npm start` for development)

2. **Upload an audio file**
   - Drag and drop an audio file onto the upload area
   - Or click "Browse Files" to select a file

3. **Analyze the audio**
   - Click the "Analyze Audio" button
   - Wait for the analysis to complete (usually 2-10 seconds)

4. **Review results**
   - View the deepfake detection verdict
   - Check confidence scores and probabilities
   - Examine extracted audio features
   - Save results if needed

### Understanding Results

#### Verdict Card
- **✓ Authentic Audio**: The audio appears to be genuine
- **⚠️ Deepfake Detected**: The audio appears to be AI-generated

#### Confidence Score
- **90-100%**: Very high confidence
- **70-89%**: High confidence
- **50-69%**: Moderate confidence
- **Below 50%**: Low confidence (inconclusive)

#### Probability Scores
- **Authentic Probability**: Likelihood that audio is genuine
- **Deepfake Probability**: Likelihood that audio is AI-generated

---

## 🔨 Building from Source

### Development Build

```bash
# Start development server
npm start
```

This will:
- Start the React development server on http://localhost:3000
- Launch the Python backend on http://127.0.0.1:8000
- Open the Electron application

### Production Build

#### Windows Executable

```bash
# Build Windows installer and portable executable
npm run build:win

# Build Windows 64-bit only
npm run build:win64
```

Or use the batch script:
```bash
build_windows.bat
```

The built application will be in the `dist/` folder:
- `AI Audio Deepfake Detector Setup.exe` - Installer
- `AI Audio Deepfake Detector.exe` - Portable executable

---

## 🏗️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Electron Main Process                │
│  - Window Management                                    │
│  - IPC Communication                                    │
│  - Python Backend Lifecycle                             │
└────────────┬────────────────────────────────────────────┘
             │
             ├──────────────┬──────────────────────────────┐
             │              │                              │
┌────────────▼──────┐  ┌───▼──────────────┐  ┌───────────▼────────┐
│  React Frontend   │  │  Python Backend  │  │   File System      │
│  - UI Components  │  │  - FastAPI       │  │   - Audio Files    │
│  - Audio Player   │  │  - ML Models     │  │   - Results Export │
│  - Visualization  │  │  - Audio Proc.   │  │                    │
└───────────────────┘  └──────────────────┘  └────────────────────┘
```

### Component Breakdown

#### Frontend (React + Electron)
- **Main Process** (`electron/main.js`): Window management, backend lifecycle
- **Preload Script** (`electron/preload.js`): Secure IPC bridge
- **React App** (`src/`): User interface and interactions
- **Components**: Header, FileUpload, AudioVisualizer, AnalysisResults, etc.

#### Backend (Python + FastAPI)
- **API Server** (`backend/main.py`): REST API endpoints
- **Audio Processor** (`backend/audio_processor.py`): Feature extraction
- **Deepfake Detector** (`backend/deepfake_detector.py`): ML inference
- **Models** (`backend/models.py`): Data validation schemas

---

## 🛠️ Technology Stack

### Frontend
- **Electron** 28.0.0 - Desktop application framework
- **React** 18.2.0 - UI library
- **React Dropzone** 14.2.3 - File upload
- **Chart.js** 4.4.0 - Data visualization
- **WaveSurfer.js** 7.4.4 - Audio waveform rendering

### Backend
- **Python** 3.8+
- **FastAPI** 0.109.0 - Web framework
- **Uvicorn** 0.27.0 - ASGI server
- **Librosa** 0.10.1 - Audio analysis
- **PyTorch** 2.1.2 - Machine learning
- **Scikit-learn** 1.3.2 - ML utilities
- **NumPy** 1.24.3 - Numerical computing

### Build Tools
- **Electron Builder** 24.9.1 - Application packaging
- **React Scripts** 5.0.1 - Build tooling
- **Concurrently** 8.2.2 - Process management

---

## 💻 Development

### Project Structure

```
ai-audio-deepfake-detector/
├── backend/                    # Python backend
│   ├── models/                # ML model files
│   ├── uploads/               # Temporary upload storage
│   ├── __init__.py
│   ├── config.py              # Configuration
│   ├── main.py                # FastAPI application
│   ├── audio_processor.py     # Audio feature extraction
│   ├── deepfake_detector.py   # ML inference
│   ├── models.py              # Pydantic models
│   └── requirements.txt       # Python dependencies
├── electron/                  # Electron main process
│   ├── main.js                # Main process entry
│   └── preload.js             # Preload script
├── public/                    # Static assets
│   └── index.html
├── src/                       # React source code
│   ├── components/            # React components
│   │   ├── Header.js
│   │   ├── FileUpload.js
│   │   ├── AnalysisResults.js
│   │   ├── AudioVisualizer.js
│   │   ├── LoadingSpinner.js
│   │   └── StatusBar.js
│   ├── App.js                 # Main App component
│   ├── App.css
│   ├── index.js               # React entry point
│   └── index.css
├── assets/                    # Build assets
│   └── icon.png
├── .github/                   # GitHub workflows
│   └── workflows/
│       └── build.yml
├── .gitignore
├── package.json               # Node dependencies
├── setup.py                   # Python package setup
├── build_windows.bat          # Build script
├── install_dependencies.bat   # Install script
└── README.md
```

### Running Tests

```bash
# Frontend tests
npm test

# Backend tests
cd backend
pytest
```

### Code Quality

```bash
# Lint JavaScript/React
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Copy from .env.example
API_HOST=127.0.0.1
API_PORT=8000
```

---

## 🧪 Testing

### Running Tests

#### Frontend Tests
```bash
npm test
```

#### Backend Tests
```bash
cd backend
pytest tests/
```

### Test Coverage

```bash
# Frontend coverage
npm test -- --coverage

# Backend coverage
cd backend
pytest --cov=. --cov-report=html
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Librosa** team for audio processing tools
- **PyTorch** community for ML frameworks
- **Electron** team for desktop application framework
- All contributors and users of this project

---

## 📞 Support

For support, please:
- Open an issue on [GitHub Issues](https://github.com/yourusername/ai-audio-deepfake-detector/issues)
- Check existing documentation
- Review FAQ section

---

## 🔮 Roadmap

### Version 1.1.0
- [ ] Real-time microphone input analysis
- [ ] Batch processing multiple files
- [ ] Advanced visualization (spectrograms)
- [ ] Custom model training interface

### Version 1.2.0
- [ ] Cloud-based model updates
- [ ] Integration with audio editing software
- [ ] API for third-party integrations
- [ ] Mobile companion app

### Version 2.0.0
- [ ] Multi-language support
- [ ] Advanced reporting and analytics
- [ ] Team collaboration features
- [ ] Enterprise deployment options

---

<div align="center">

**Made with ❤️ for audio authenticity**

[Report Bug](https://github.com/yourusername/ai-audio-deepfake-detector/issues) · [Request Feature](https://github.com/yourusername/ai-audio-deepfake-detector/issues)

</div>
