import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app header', () => {
  render(<App />);
  const headerElement = screen.getByText(/AI Audio Deepfake Detector/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders file upload component', () => {
  render(<App />);
  const uploadElement = screen.getByText(/Drag & Drop Audio File/i);
  expect(uploadElement).toBeInTheDocument();
});
