# Contributing to AI Audio Deepfake Detector

Thank you for considering contributing to AI Audio Deepfake Detector! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Documentation](#documentation)

## Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

### Our Standards

- Be respectful and inclusive
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Python 3.8+
- Git

### Setting Up Development Environment

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/yourusername/ai-audio-deepfake-detector.git
   cd ai-audio-deepfake-detector
   ```

3. Install dependencies:
   ```bash
   # Node.js dependencies
   npm install

   # Python dependencies
   cd backend
   pip install -r requirements.txt
   pip install pytest pytest-cov
   cd ..
   ```

4. Create a branch for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Process

### Branch Naming Convention

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions or updates

Examples:
- `feature/batch-processing`
- `fix/audio-loading-error`
- `docs/update-readme`

### Commit Message Guidelines

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(analyzer): add batch processing support

Implement batch processing to analyze multiple audio files
simultaneously. Includes progress tracking and result aggregation.

Closes #123
```

```
fix(ui): resolve waveform rendering on small screens

- Adjust canvas dimensions for mobile devices
- Fix responsive layout issues
- Update CSS media queries

Fixes #456
```

## Pull Request Process

1. **Update your fork**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run tests**:
   ```bash
   # Frontend tests
   npm test

   # Backend tests
   cd backend
   pytest
   ```

3. **Update documentation** if needed

4. **Create Pull Request**:
   - Use a clear, descriptive title
   - Reference related issues
   - Describe changes in detail
   - Include screenshots for UI changes
   - List any breaking changes

5. **PR Review Process**:
   - Wait for CI/CD checks to pass
   - Address reviewer feedback
   - Maintain a single commit per logical change
   - Keep PRs focused and reasonably sized

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
- [ ] Frontend tests pass
- [ ] Backend tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)

## Related Issues
Closes #XXX

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] No new warnings generated
```

## Coding Standards

### JavaScript/React

- Use ES6+ features
- Follow Airbnb JavaScript Style Guide
- Use functional components and hooks
- Meaningful variable and function names
- Keep components small and focused

```javascript
// Good
const AnalyzeButton = ({ onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="analyze-btn"
    >
      Analyze Audio
    </button>
  );
};

// Avoid
const btn = (p) => <button onClick={p.o} disabled={p.d}>Analyze</button>;
```

### Python

- Follow PEP 8 style guide
- Use type hints
- Write docstrings for functions/classes
- Keep functions focused and small

```python
# Good
def extract_features(file_path: Path) -> Dict[str, float]:
    """
    Extract audio features from file.

    Args:
        file_path: Path to audio file

    Returns:
        Dictionary of extracted features
    """
    # Implementation
    pass

# Avoid
def ef(f):
    # Extract features
    pass
```

### CSS

- Use BEM naming convention
- Mobile-first approach
- Use CSS variables for theming
- Keep specificity low

```css
/* Good */
.file-upload {
  /* Base styles */
}

.file-upload__button {
  /* Button styles */
}

.file-upload--disabled {
  /* Disabled state */
}
```

## Testing Guidelines

### Frontend Testing

- Write tests for components
- Test user interactions
- Test edge cases
- Aim for >80% coverage

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import AnalyzeButton from './AnalyzeButton';

test('calls onClick when clicked', () => {
  const handleClick = jest.fn();
  render(<AnalyzeButton onClick={handleClick} />);

  fireEvent.click(screen.getByText('Analyze Audio'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

### Backend Testing

- Test API endpoints
- Test business logic
- Test error handling
- Use fixtures for common setups

```python
def test_analyze_audio_success(client):
    """Test successful audio analysis."""
    files = {'file': ('test.wav', audio_data, 'audio/wav')}
    response = client.post('/analyze', files=files)

    assert response.status_code == 200
    data = response.json()
    assert 'is_deepfake' in data
    assert 'confidence' in data
```

## Documentation

### Code Documentation

- Add JSDoc comments for functions
- Write Python docstrings
- Explain complex algorithms
- Document API endpoints

### User Documentation

- Update README for new features
- Add usage examples
- Include screenshots
- Keep docs up-to-date

## Questions?

Feel free to:
- Open an issue for discussion
- Ask in pull request comments
- Contact maintainers directly

Thank you for contributing! 🎉
